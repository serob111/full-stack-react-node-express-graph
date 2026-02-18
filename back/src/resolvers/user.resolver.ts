import userService from "../services/user.service";
import { GraphQLContext } from "../types/ctx";

export const userResolvers = {
  Query: {
    user: (_: unknown, __: unknown, ctx: GraphQLContext) => {
      if (!ctx.user) {
        throw new Error("Unauthorized");
      }
      return ctx.user;
    },
  },
  Mutation: {
    register: (_: unknown, args: { email: string; password: string }) => {
      return userService.signup({
        email: args.email,
        password: args.password,
      });
    },
    login: (_: unknown, args: { email: string; password: string }) => {
      return userService.login(args);
    },
  },
};
