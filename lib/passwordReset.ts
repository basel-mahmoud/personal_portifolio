const RESET_TOKEN_TTL_MS = 30 * 60 * 1000;

export function createPasswordResetExpiry(from = Date.now()) {
  return new Date(from + RESET_TOKEN_TTL_MS);
}

export function isPasswordResetTokenExpired(expiresAt: Date | string, now = Date.now()) {
  const expiryMs = new Date(expiresAt).getTime();
  return Number.isNaN(expiryMs) || expiryMs <= now;
}
