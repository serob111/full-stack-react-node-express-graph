import teamService from "../services/team.service";
import { GraphQLContext } from "../types/ctx";

export const teamResolvers = {
  Query: {
    getTeam: (_: unknown, __: unknown, ctx: GraphQLContext) => {
      if (!ctx.user) {
        throw new Error("Unauthorized");
      }
      return teamService.getTeam(ctx.user.id);
    },
  },
  Mutation: {
    updateTeam: (
      _: unknown,
      args: { name?: string; country?: string },
      ctx: GraphQLContext
    ) => {
      if (!ctx.user) {
        return { ok: false, message: "Unauthorized" };
      }
      return teamService.updateTeam(ctx.user.id, {
        name: args.name,
        country: args.country,
      });
    },
  },
};
