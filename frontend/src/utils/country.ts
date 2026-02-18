const COUNTRY_FLAGS: Record<string, string> = {
  Romania: "🇷🇴",
  France: "🇫🇷",
  Spain: "🇪🇸",
  Germany: "🇩🇪",
  Italy: "🇮🇹",
  England: "🇬🇧",
  Portugal: "🇵🇹",
  Netherlands: "🇳🇱",
  Brazil: "🇧🇷",
  Argentina: "🇦🇷",
  Armenia:"🇦🇷m"
};

export function countryWithFlag(country?: string | null) {
  if (!country) return "";
  const flag = COUNTRY_FLAGS[country];
  return flag ? `${flag} ${country}` : country;
}
