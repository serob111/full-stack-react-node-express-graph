import playerService from "../services/player.service";
import { GraphQLContext } from "../types/ctx";
import { MarketFilterInput } from "../types/player";

export const playerResolvers = {
  Query: {
    transferMarket: (
      _: unknown,
      args: { filter?: MarketFilterInput },
      ctx: GraphQLContext
    ) => {
      if (!ctx.user) {
        throw new Error("Unauthorized");
      }
      return playerService.getTransferMarket(args.filter);
    },
  },
  Mutation: {
    updatePlayer: (
      _: unknown,
      args: { id: string; firstName?: string; lastName?: string; country?: string },
      ctx: GraphQLContext
    ) => {
      if (!ctx.user) {
        return { ok: false, message: "Unauthorized" };
      }

      return playerService.updatePlayer(ctx.user.id, args.id, {
        firstName: args.firstName,
        lastName: args.lastName,
        country: args.country,
      });
    },
    listPlayerForTransfer: (
      _: unknown,
      args: { playerId: string; askingPrice: number },
      ctx: GraphQLContext
    ) => {
      if (!ctx.user) {
        return { ok: false, message: "Unauthorized" };
      }
      return playerService.listPlayerForTransfer(
        ctx.user.id,
        args.playerId,
        args.askingPrice
      );
    },
    removePlayerFromTransferList: (
      _: unknown,
      args: { playerId: string },
      ctx: GraphQLContext
    ) => {
      if (!ctx.user) {
        return { ok: false, message: "Unauthorized" };
      }
      return playerService.removePlayerFromTransferList(ctx.user.id, args.playerId);
    },
    buyPlayer: (
      _: unknown,
      args: { transferId: string },
      ctx: GraphQLContext
    ) => {
      if (!ctx.user) {
        return { ok: false, message: "Unauthorized" };
      }
      return playerService.buyPlayer(ctx.user.id, args.transferId);
    },
  },
};
