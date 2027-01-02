export function formatIndex(index: number): string {
  return String(index).padStart(2, "0");
}

export function formatPhoneHref(phone: string): string {
  const normalized = phone.replace(/[^\d+]/g, "");
  return `tel:${normalized}`;
}

export function generateReferenceCode(prefix = "PXL"): string {
  const bytes = new Uint8Array(4);
  globalThis.crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
  return `${prefix}-${hex}`;
}

const BARE_DOMAIN_PATH_REGEX = /^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+(\/.*)?$/;
const CONTROL_AND_BIDI_REGEX =
  /[\u0000-\u0020\u007F\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]+/g;

/**
 * Enforces strict `https://` protocol, strips control/bidi characters, rejects
 * embedded user:pass@ credentials, and auto-normalizes bare domains (e.g. `cal.com/pixels-tech`).
 */
export function sanitizeExternalHttpsUrl(
  rawUrl: string | undefined,
  fallbackUrl: string
): string {
  if (!rawUrl) return fallbackUrl;
  const cleaned = rawUrl.replace(CONTROL_AND_BIDI_REGEX, "");
  if (!cleaned) return fallbackUrl;

  const candidate = BARE_DOMAIN_PATH_REGEX.test(cleaned)
    ? `https://${cleaned}`
    : cleaned;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:") return fallbackUrl;
    if (parsed.username || parsed.password) return fallbackUrl;
    return parsed.toString();
  } catch {
    return fallbackUrl;
  }
}
