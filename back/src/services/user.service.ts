import { prisma } from "../db/prisma";
import { generateTokens } from "../config/jwt";
import { compareHash, doHash } from "../utils/pipe";
import { generatePlayers } from "../utils/playerGen";
import { isEmail, isValidPassword, normalizeEmail } from "../utils/validation";
import { AuthPayload, LoginInput, SignupInput } from "../types/user";

class UserService {
  async signup(data: SignupInput): Promise<AuthPayload> {
    const email = normalizeEmail(data.email);
    const password = data.password.trim();

    if (!isEmail(email)) {
      return { ok: false, message: "Invalid email" };
    }

    if (!isValidPassword(password)) {
      return { ok: false, message: "Password must be at least 6 characters" };
    }

    try {
      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) {
        return { ok: false, message: "Email already in use" };
      }

      const hash = await doHash(password);

      const user = await prisma.$transaction(async (tx) => {
        const created = await tx.user.create({
          data: {
            email,
            password: hash,
            team: {
              create: {
                name: "My Fantasy Team",
                country: "Unknown",
                budget: 5_000_000,
              },
            },
          },
          include: { team: true },
        });

        const players = generatePlayers(created.team!.id);
        await tx.player.createMany({ data: players });

        return created;
      });

      const token = generateTokens(user.id);

      return { ok: true, token, userId: user.id };
    } catch (error) {
      console.error("SIGNUP ERROR:", error);
      return { ok: false, message: "Internal server error" };
    }
  }

  async login(data: LoginInput): Promise<AuthPayload> {
    const email = normalizeEmail(data.email);
    const password = data.password.trim();

    if (!isEmail(email) || !isValidPassword(password)) {
      return { ok: false, message: "Invalid credentials" };
    }

    try {
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        return { ok: false, message: "Invalid credentials" };
      }

      const match = await compareHash(password, user.password);
      if (!match) {
        return { ok: false, message: "Invalid credentials" };
      }

      const token = generateTokens(user.id);
      return { ok: true, token, userId: user.id };
    } catch (error) {
      console.error("LOGIN ERROR:", error);
      return { ok: false, message: "Internal server error" };
    }
  }
}

export default new UserService();
