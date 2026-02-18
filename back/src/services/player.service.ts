import { Prisma } from "@prisma/client";
import { prisma } from "../db/prisma";
import { MarketFilterInput, UpdatePlayerInput } from "../types/player";
import {
  isNonEmptyString,
  isValidName,
  isValidPrice,
  sanitizeLabel,
} from "../utils/validation";
import { randomInt } from "../utils/random";

const FEE_RATE = 0.1;

function calcPriceWithFee(price: number) {
  return price + Math.ceil(price * FEE_RATE);
}

function adjustMarketValue(value: number) {
  const percent = randomInt(10, 50);
  const direction = Math.random() < 0.5 ? -1 : 1;
  const adjusted = Math.round(value * (1 + direction * percent / 100));
  return Math.max(1, adjusted);
}

class PlayerService {
  async updatePlayer(userId: string, playerId: string, data: UpdatePlayerInput) {
    try {
      if (!data.firstName && !data.lastName && !data.country) {
        return { ok: false, message: "Nothing to update" };
      }

      const update: Prisma.PlayerUpdateInput = {};

      if (isNonEmptyString(data.firstName)) {
        const firstName = sanitizeLabel(data.firstName as string)
        if (!isValidName(firstName)) {
          return { ok: false, message: "Invalid first name" };
        }
        update.firstName = firstName;
      }

      if (isNonEmptyString(data.lastName)) {
        const lastName = sanitizeLabel(data.lastName as string)
        if (!isValidName(lastName)) {
          return { ok: false, message: "Invalid last name" };
        }
        update.lastName = lastName;
      }

      if (isNonEmptyString(data.country)) {
        const country = sanitizeLabel(data.country as string)
        if (!isValidName(country)) {
          return { ok: false, message: "Invalid country" };
        }
        update.country = country;
      }

      if (!Object.keys(update).length) {
        return { ok: false, message: "Nothing to update" };
      }

      const player = await prisma.player.findFirst({
        where: { id: playerId, team: { userId } },
      });

      if (!player) {
        return { ok: false, message: "Player not found" };
      }

      await prisma.player.update({
        where: { id: playerId },
        data: update,
      });

      return { ok: true };
    } catch (error) {
      console.error("UPDATE PLAYER ERROR:", error);
      return { ok: false, message: "Internal server error" };
    }
  }

  async listPlayerForTransfer(userId: string, playerId: string, askingPrice: number) {
    if (!isValidPrice(askingPrice)) {
      return { ok: false, message: "Invalid asking price" };
    }

    try {
      const player = await prisma.player.findFirst({
        where: { id: playerId, team: { userId } },
        include: { transfer: true },
      });

      if (!player) {
        return { ok: false, message: "Player not found" };
      }

      if (player.transfer) {
        return { ok: false, message: "Player already listed" };
      }

      await prisma.transfer.create({
        data: {
          playerId: player.id,
          price: Math.round(askingPrice),
        },
      });

      return { ok: true };
    } catch (error) {
      console.error("LIST PLAYER ERROR:", error);
      return { ok: false, message: "Internal server error" };
    }
  }

  async removePlayerFromTransferList(userId: string, playerId: string) {
    try {
      const transfer = await prisma.transfer.findFirst({
        where: { playerId, player: { team: { userId } } },
      });

      if (!transfer) {
        return { ok: false, message: "Transfer not found" };
      }

      await prisma.transfer.delete({ where: { id: transfer.id } });

      return { ok: true };
    } catch (error) {
      console.error("REMOVE TRANSFER ERROR:", error);
      return { ok: false, message: "Internal server error" };
    }
  }

  async buyPlayer(userId: string, transferId: string) {
    try {
      const buyer = await prisma.user.findUnique({
        where: { id: userId },
        include: { team: true },
      });

      if (!buyer?.team) {
        return { ok: false, message: "Team not found" };
      }

      const transfer = await prisma.transfer.findUnique({
        where: { id: transferId },
        include: { player: { include: { team: true } } },
      });

      if (!transfer) {
        return { ok: false, message: "Transfer not found" };
      }

      const sellerTeam = transfer.player.team;
      if (sellerTeam.userId === userId) {
        return { ok: false, message: "Cannot buy your own player" };
      }

      const totalCost = calcPriceWithFee(transfer.price);
      if (buyer.team.budget < totalCost) {
        return { ok: false, message: "Insufficient budget" };
      }

      const newValue = adjustMarketValue(transfer.player.marketValue);

      await prisma.$transaction([
        prisma.team.update({
          where: { id: buyer.team.id },
          data: { budget: { decrement: totalCost } },
        }),
        prisma.team.update({
          where: { id: sellerTeam.id },
          data: { budget: { increment: transfer.price } },
        }),
        prisma.player.update({
          where: { id: transfer.playerId },
          data: { teamId: buyer.team.id, marketValue: newValue },
        }),
        prisma.transfer.delete({ where: { id: transfer.id } }),
      ]);

      return { ok: true };
    } catch (error) {
      console.error("BUY PLAYER ERROR:", error);
      return { ok: false, message: "Internal server error" };
    }
  }

  async getTransferMarket(filter?: MarketFilterInput) {
    const where: Prisma.TransferWhereInput = {};
    const playerWhere: Prisma.PlayerWhereInput = {};

    if (filter?.country && isNonEmptyString(filter.country)) {
      playerWhere.country = {
        contains: sanitizeLabel(filter.country),
        mode: "insensitive",
      };
    }

    if (filter?.teamName && isNonEmptyString(filter.teamName)) {
      playerWhere.team = {
        name: { contains: sanitizeLabel(filter.teamName), mode: "insensitive" },
      };
    }

    if (filter?.playerName && isNonEmptyString(filter.playerName)) {
      const search = sanitizeLabel(filter.playerName);
      playerWhere.OR = [
        { firstName: { contains: search, mode: "insensitive" } },
        { lastName: { contains: search, mode: "insensitive" } },
      ];
    }

    if (Object.keys(playerWhere).length) {
      where.player = playerWhere;
    }

    const minValue = filter?.minValueWithFee ?? undefined;
    const maxValue = filter?.maxValueWithFee ?? undefined;

    if (minValue !== undefined || maxValue !== undefined) {
      const bounds: Prisma.IntFilter = {};
      if (minValue !== undefined) {
        bounds.gte = Math.ceil(minValue / (1 + FEE_RATE));
      }
      if (maxValue !== undefined) {
        bounds.lte = Math.floor(maxValue / (1 + FEE_RATE));
      }
      where.price = bounds;
    }

    const transfers = await prisma.transfer.findMany({
      where,
      include: { player: { include: { team: true } } },
      orderBy: { createdAt: "desc" },
    });

    return transfers.map((transfer) => ({
      id: transfer.id,
      askingPrice: transfer.price,
      priceWithFee: calcPriceWithFee(transfer.price),
      player: transfer.player,
      sellerTeam: transfer.player.team,
    }));
  }
}

export default new PlayerService();
