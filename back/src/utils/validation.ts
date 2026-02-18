const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function isEmail(email: string) {
  return EMAIL_REGEX.test(email);
}

export function isNonEmptyString(value?: string | null) {
  return typeof value === "string" && value.trim().length > 0;
}

export function sanitizeLabel(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

export function isValidName(value: string, min = 2, max = 60) {
  const trimmed = sanitizeLabel(value);
  return trimmed.length >= min && trimmed.length <= max;
}

export function isValidPassword(value: string, min = 6, max = 128) {
  return value.length >= min && value.length <= max;
}

export function isValidPrice(value: number) {
  return Number.isFinite(value) && value > 0;
}
