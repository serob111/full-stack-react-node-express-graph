import { prisma } from "../db/prisma";
import { playerResolvers } from "./player.resolver";
import { teamResolvers } from "./team.resolver";
import { userResolvers } from "./user.resolver";

const resolversList = [userResolvers, teamResolvers, playerResolvers];

const mergeResolvers = (key: "Query" | "Mutation") =>
  resolversList.reduce<Record<string, unknown>>((acc, resolver) => {
    const section = resolver[key] as Record<string, unknown> | undefined;
    return section ? { ...acc, ...section } : acc;
  }, {});

export const resolvers = {
  Query: {
    _health: () => "ok",
    ...mergeResolvers("Query"),
  },
  Mutation: {
    ...mergeResolvers("Mutation"),
  },
  Team: {
    value: async (parent: { id: string; players?: { marketValue: number }[] }) => {
      if (parent.players?.length) {
        return parent.players.reduce(
          (sum, player) => sum + player.marketValue,
          0
        );
      }

      const result = await prisma.player.aggregate({
        where: { teamId: parent.id },
        _sum: { marketValue: true },
      });

      return result._sum.marketValue ?? 0;
    },
  },
  TransferListing: {
    sellerTeam: (parent: { player: { team: unknown } }) => parent.player.team,
  },
  Player: {
    team: async (parent: { team?: unknown; teamId: string }) => {
      if (parent.team) {
        return parent.team;
      }
      return prisma.team.findUnique({ where: { id: parent.teamId } });
    },
  },
};
