import { prisma } from "../db/prisma";
import { UpdateTeamInput } from "../types/team";
import { isNonEmptyString, isValidName, sanitizeLabel } from "../utils/validation";

class TeamService {
  async getTeam(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { team: { include: { players: true } } },
    });

    if (!user?.team) {
      throw new Error("Team not found");
    }

    return user.team;
  }

  async updateTeam(userId: string, data: UpdateTeamInput) {
    try {
      if (!data.name && !data.country) {
        return { ok: false, message: "Nothing to update" };
      }

      const update: Record<string, string> = {};

      if (isNonEmptyString(data.name)) {
        const name = sanitizeLabel(data.name as string)
        if (!isValidName(name)) {
          return { ok: false, message: "Invalid team name" };
        }
        update.name = name;
      }

      if (isNonEmptyString(data.country)) {
        const country = sanitizeLabel(data.country as string);
        if (!isValidName(country)) {
          return { ok: false, message: "Invalid team country" };
        }
        update.country = country;
      }

      if (!Object.keys(update).length) {
        return { ok: false, message: "Nothing to update" };
      }

      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: { team: true },
      });

      if (!user?.team) {
        return { ok: false, message: "Team not found" };
      }

      await prisma.team.update({
        where: { id: user.team.id },
        data: update,
      });

      return { ok: true };
    } catch (error) {
      console.error("UPDATE TEAM ERROR:", error);
      return { ok: false, message: "Internal server error" };
    }
  }
}

export default new TeamService();
