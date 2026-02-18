import { verifyToken } from "../config/jwt";
import { prisma } from "../db/prisma";
import { UserWithTeam } from "../types/ctx";

export async function getUserFromToken(
  authHeader?: string
): Promise<UserWithTeam | null> {
    if (!authHeader) return null;
  
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : authHeader;
  
    try {
      const payload = verifyToken(token);
      const user = await prisma.user.findUnique({
        where: { id: payload.id },
        include: {
          team: {
            include: { players: true },
          },
        },
      });
  
      return user;
    } catch {
      return null;
    }
  }
