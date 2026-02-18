const POSITION_CODE: Record<string, string> = {
  GOALKEEPER: "GK",
  DEFENDER: "DF",
  MIDFIELDER: "MF",
  ATTACKER: "FW",
};

const POSITION_LABEL: Record<string, string> = {
  GOALKEEPER: "Goalkeeper",
  DEFENDER: "Defender",
  MIDFIELDER: "Midfielder",
  ATTACKER: "Attacker",
};

export function positionCode(position?: string | null) {
  if (!position) return "";
  return POSITION_CODE[position] ?? position;
}

export function positionLabel(position?: string | null) {
  if (!position) return "";
  return POSITION_LABEL[position] ?? position;
}
