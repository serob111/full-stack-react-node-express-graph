import { Position } from "@prisma/client";
import { randomFrom, randomInt } from "./random";

const FIRST_NAMES = ["Leo", "Max", "Alex", "David", "Marco", "John"];
const LAST_NAMES = ["Smith", "Rossi", "Garcia", "Ivanov", "Silva"];
const COUNTRIES = ["England", "Spain", "Italy", "Germany", "Brazil"];

export function generatePlayers(teamId: string) {
  const config = [
    { position: Position.GOALKEEPER, count: 3 },
    { position: Position.DEFENDER, count: 6 },
    { position: Position.MIDFIELDER, count: 6 },
    { position: Position.ATTACKER, count: 5 },
  ];

  const players = [];

  for (const { position, count } of config) {
    for (let i = 0; i < count; i++) {
      players.push({
        firstName: randomFrom(FIRST_NAMES),
        lastName: randomFrom(LAST_NAMES),
        country: randomFrom(COUNTRIES),
        age: randomInt(18, 40),
        marketValue: randomInt(500_000, 2_000_000),
        position,
        teamId,
      });
    }
  }

  return players;
}
