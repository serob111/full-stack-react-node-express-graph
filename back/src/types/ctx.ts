import { Player, Team, User } from "@prisma/client";

export type UserWithTeam = User & {
  team?: (Team & { players: Player[] }) | null;
};

export interface GraphQLContext {
  user: UserWithTeam | null;
}
