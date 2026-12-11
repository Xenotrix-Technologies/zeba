const COOLDOWN_STORAGE_KEY = 'zeba_cod_otp_cooldowns';
const CHECKOUT_SESSION_KEY = 'zeba_cod_checkout_state';

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

/**
 * Convert server cooldown metadata into a local epoch ms timestamp,
 * immune to browser/server clock drift.
 */
export function computeCooldownEndMs({ cooldownSeconds, cooldownEndsAt, serverTime } = {}) {
  const now = Date.now();
  if (typeof cooldownSeconds === 'number' && !Number.isNaN(cooldownSeconds)) {
    if (cooldownSeconds <= 0) return 0;
    return now + Math.ceil(cooldownSeconds) * 1000;
  }
  if (cooldownEndsAt) {
    const endsMs = new Date(cooldownEndsAt).getTime();
    const serverNowMs = serverTime ? new Date(serverTime).getTime() : now;
    if (!Number.isNaN(endsMs) && !Number.isNaN(serverNowMs)) {
      const remainingMs = endsMs - serverNowMs;
      return remainingMs > 0 ? now + remainingMs : 0;
    }
  }
  return 0;
}

export function getRemainingCooldownSeconds(endMs) {
  if (!endMs || typeof endMs !== 'number') return 0;
  const diff = endMs - Date.now();
  return diff > 0 ? Math.ceil(diff / 1000) : 0;
}

export function getStoredCooldownEndMs(email) {
  const clean = normalizeEmail(email);
  if (!clean) return 0;
  try {
    const raw = localStorage.getItem(COOLDOWN_STORAGE_KEY);
    if (!raw) return 0;
    const map = JSON.parse(raw);
    const endMs = Number(map?.[clean] || 0);
    if (endMs > Date.now()) {
      return endMs;
    }
    return 0;
  } catch {
    return 0;
  }
}

export function setStoredCooldownEndMs(email, endMs) {
  const clean = normalizeEmail(email);
  if (!clean) return;
  try {
    const raw = localStorage.getItem(COOLDOWN_STORAGE_KEY);
    const map = raw ? JSON.parse(raw) : {};
    const now = Date.now();

    // Prune expired entries
    for (const key of Object.keys(map)) {
      if (Number(map[key] || 0) <= now) {
        delete map[key];
      }
    }

    if (endMs && endMs > now) {
      map[clean] = endMs;
    } else {
      delete map[clean];
    }

    localStorage.setItem(COOLDOWN_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

export function getStoredCheckoutOtpSession() {
  try {
    const raw = sessionStorage.getItem(CHECKOUT_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.otpExpiresAt && Number(parsed.otpExpiresAt) <= Date.now()) {
      parsed.showCodOtpModal = false;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveCheckoutOtpSession(state) {
  try {
    sessionStorage.setItem(CHECKOUT_SESSION_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function clearCheckoutOtpSession(email) {
  try {
    sessionStorage.removeItem(CHECKOUT_SESSION_KEY);
    if (email) {
      setStoredCooldownEndMs(email, 0);
    }
  } catch {
    // Ignore storage errors
  }
}
