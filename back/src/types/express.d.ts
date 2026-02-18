import { Player, Team, User } from "@prisma/client";

declare global {
  namespace Express {
    interface Request {
      user?: (User & { team?: (Team & { players: Player[] }) | null }) | null;
    }
  }
}

export {};
