export type UpdatePlayerInput = {
  firstName?: string;
  lastName?: string;
  country?: string;
};

export type MarketFilterInput = {
  country?: string | null;
  teamName?: string | null;
  playerName?: string | null;
  minValueWithFee?: number | null;
  maxValueWithFee?: number | null;
};
