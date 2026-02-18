import type { Request } from "express";
import { Player, Team, User } from "@prisma/client";

export type AuthenticatedRequest = Request & {
  user?: (User & { team?: (Team & { players: Player[] }) | null }) | null;
};
