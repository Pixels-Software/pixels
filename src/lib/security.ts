import type { NextRequest } from "next/server";
import { z } from "zod";
import type { ProjectScopeOption } from "@/types";
import { SITE_CONFIG } from "@/utils/seo";

export const PROJECT_SCOPE_VALUES: readonly [
  ProjectScopeOption,
  ...ProjectScopeOption[],
] = [
  "WEB_DEVELOPMENT",
  "MOBILE_DEVELOPMENT",
  "UIUX_DESIGN",
  "BRANDING_IDENTITY",
];

export const PROJECT_BUDGET_VALUES = [
  "UNDER $1,500",
  "$1,500 – $4,000",
  "$4,000 – $10,000",
  "CUSTOM / FLEXIBLE",
] as const;

export type ProjectBudgetOption = (typeof PROJECT_BUDGET_VALUES)[number];

const INVISIBLE_AND_BIDI_REGEX =
  /[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;

const HTML_ESCAPE_MAP: Readonly<Record<string, string>> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#x27;",
  "/": "&#x2F;",
};

export function stripInvisibleAndBidi(raw: string): string {
  return raw.replace(INVISIBLE_AND_BIDI_REGEX, "");
}

export function cleanSingleLineText(raw: string): string {
  return stripInvisibleAndBidi(raw)
    .replace(/[\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function cleanMultiLineText(raw: string): string {
  return stripInvisibleAndBidi(raw)
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

export function sanitizeInput(raw: string): string {
  return cleanSingleLineText(raw).replace(
    /[&<>"'/]/g,
    (char) => HTML_ESCAPE_MAP[char] ?? char
  );
}

const NO_CRLF_REGEX = /^[^\r\n]*$/;

const cleanedSingleLineString = (maxLen: number, maxMsg: string) =>
  z
    .string()
    .regex(NO_CRLF_REGEX, "Line breaks are not permitted.")
    .transform((val) => cleanSingleLineText(val))
    .pipe(z.string().max(maxLen, maxMsg));

export const contactFormSchema = z.object({
  name: z
    .string()
    .regex(NO_CRLF_REGEX, "Line breaks are not permitted in name.")
    .transform((val) => cleanSingleLineText(val))
    .pipe(
      z
        .string()
        .min(2, "Provide your full name (minimum 2 visible characters).")
        .max(80, "Name must stay under 80 characters.")
    ),
  email: z
    .string()
    .regex(NO_CRLF_REGEX, "Line breaks are not permitted in email.")
    .transform((val) => cleanSingleLineText(val))
    .pipe(
      z
        .string()
        .email("Enter a valid corporate or studio email address.")
        .max(120, "Email must stay under 120 characters.")
    ),
  phone: z
    .string()
    .transform((val) => cleanSingleLineText(val))
    .pipe(
      z
        .string()
        .min(7, "Enter a valid phone number with country/area code.")
        .max(28, "Phone number must stay under 28 characters.")
        .regex(/^[+\d\s()-]+$/, "Phone number contains unsupported characters.")
    ),
  company: cleanedSingleLineString(
    100,
    "Organization name must stay under 100 characters."
  )
    .optional()
    .default(""),
  scope: z.enum(PROJECT_SCOPE_VALUES),
  budget: z.enum(PROJECT_BUDGET_VALUES, {
    message: "Select a valid investment bracket.",
  }),
  message: z
    .string()
    .transform((val) => cleanMultiLineText(val))
    .pipe(
      z
        .string()
        .min(3, "Brief must be at least 3 visible characters.")
        .max(1500, "Brief must stay under 1,500 characters.")
    ),
  websiteHoneypot: z.string().max(120).optional().default(""),
});

export type ValidatedContactPayload = z.infer<typeof contactFormSchema>;

export function isHoneypotTriggered(honeypotValue: string | undefined): boolean {
  return Boolean(honeypotValue && honeypotValue.trim().length > 0);
}

// Per-process CSPRNG 128-bit secret seed (isomorphic across Node 20+ & Edge/Browser)
const RUNTIME_HASH_SEED: readonly [number, number, number, number] = (() => {
  const buf = new Uint32Array(4);
  globalThis.crypto.getRandomValues(buf);
  return [
    (buf[0] ?? 0x9e3779b9) | 1,
    (buf[1] ?? 0x85ebca6b) | 1,
    (buf[2] ?? 0xc2b2ae35) | 1,
    (buf[3] ?? 0x27d4eb2f) | 1,
  ] as const;
})();

function fmix32(h: number): number {
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/**
 * CSPRNG-keyed 128-bit avalanche hash. Unpredictable to external attackers
 * (defeats offline collision crafting) while remaining synchronous and isomorphic.
 */
export function computeKeyedFingerprint(input: string): string {
  let h1 = RUNTIME_HASH_SEED[0] ^ input.length;
  let h2 = RUNTIME_HASH_SEED[1] ^ (input.length * 0x9e3779b9);
  let h3 = RUNTIME_HASH_SEED[2] ^ 0x6a09e667;
  let h4 = RUNTIME_HASH_SEED[3] ^ 0xbb67ae85;

  for (let i = 0; i < input.length; i++) {
    const k = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ k, 0x85ebca6b);
    h1 = ((h1 << 13) | (h1 >>> 19)) ^ h2;
    h2 = Math.imul(h2 ^ (k + i), 0xc2b2ae35);
    h2 = ((h2 << 15) | (h2 >>> 17)) ^ h3;
    h3 = Math.imul(h3 ^ (k * 31), 0x27d4eb2f);
    h3 = ((h3 << 17) | (h3 >>> 15)) ^ h4;
    h4 = Math.imul(h4 ^ (k ^ (i << 3)), 0x165667b1);
    h4 = ((h4 << 11) | (h4 >>> 21)) ^ h1;
  }

  const d1 = fmix32(h1 ^ h4).toString(16).padStart(8, "0");
  const d2 = fmix32(h2 ^ h1).toString(16).padStart(8, "0");
  const d3 = fmix32(h3 ^ h2).toString(16).padStart(8, "0");
  const d4 = fmix32(h4 ^ h3).toString(16).padStart(8, "0");
  return `${d1}${d2}${d3}${d4}`;
}

const VALID_IP_TOKEN_REGEX = /^[0-9a-fA-F:.]{3,64}$/;

function normalizeIpCandidate(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!VALID_IP_TOKEN_REGEX.test(trimmed)) return null;
  return trimmed.toLowerCase();
}

export function extractClientIp(request: NextRequest): string {
  const isVercelEdge = process.env.VERCEL === "1";

  if (isVercelEdge) {
    // Only trust headers strictly overwritten by Vercel's edge proxy (never spoofable x-vercel-ip)
    const vercelForwarded = normalizeIpCandidate(
      request.headers.get("x-vercel-forwarded-for")?.split(",")[0]
    );
    if (vercelForwarded) return vercelForwarded;

    const realIp = normalizeIpCandidate(request.headers.get("x-real-ip") ?? undefined);
    if (realIp) return realIp;
  } else if (process.env.TRUST_PROXY === "1") {
    const forwardedFor = request.headers.get("x-forwarded-for");
    if (forwardedFor) {
      const parts = forwardedFor
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean);
      const rightmostHop = normalizeIpCandidate(parts[parts.length - 1]);
      if (rightmostHop) return rightmostHop;
    }

    const realIp = normalizeIpCandidate(request.headers.get("x-real-ip") ?? undefined);
    if (realIp) return realIp;
  }

  // Off-Vercel without proxy: partition fallback bucket by client UA/Accept-Language digest
  // so a single visitor cannot trigger a global 127.0.0.1 lockout for all users.
  const ua = (request.headers.get("user-agent") ?? "").slice(0, 160);
  const lang = (request.headers.get("accept-language") ?? "").slice(0, 64);
  if (ua || lang) {
    return `fallback-${computeKeyedFingerprint(`${ua}|${lang}`).slice(0, 16)}`;
  }

  return "127.0.0.1";
}

const LOOPBACK_HOST_REGEX = /^(localhost|127\.0\.0\.1|\[::1\])(:\d{1,5})?$/;

function buildTrustedHostsSet(request: NextRequest): Set<string> {
  const trusted = new Set<string>();

  try {
    trusted.add(new URL(SITE_CONFIG.url).host.toLowerCase());
  } catch {
    // Ignore malformed fallback
  }

  for (const envHost of [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ]) {
    if (envHost?.trim()) {
      trusted.add(envHost.trim().toLowerCase());
    }
  }

  if (process.env.VERCEL === "1") {
    const fwdHost = request.headers
      .get("x-forwarded-host")
      ?.split(",")[0]
      ?.trim()
      .toLowerCase();
    if (fwdHost) trusted.add(fwdHost);

    const reqHost = request.headers.get("host")?.trim().toLowerCase();
    if (reqHost) trusted.add(reqHost);
  } else {
    const reqHost = request.headers.get("host")?.trim().toLowerCase();
    if (reqHost && LOOPBACK_HOST_REGEX.test(reqHost)) {
      trusted.add(reqHost);
    }
    const nextHost = request.nextUrl.host.toLowerCase();
    if (LOOPBACK_HOST_REGEX.test(nextHost)) {
      trusted.add(nextHost);
    }
  }

  return trusted;
}

/**
 * Fail-closed CSRF & Cross-Origin guard:
 * Blocks Simple-Request CSRF, header-stripped requests (missing both Origin and Referer),
 * cross-site Sec-Fetch-Site, and Host+Origin pair spoofing.
 */
export function verifyJsonSameOrigin(
  request: NextRequest
):
  | { readonly ok: true }
  | {
      readonly ok: false;
      readonly status: 403 | 415;
      readonly error: string;
    } {
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.startsWith("application/json")) {
    return {
      ok: false,
      status: 415,
      error: "Unsupported Media Type. Content-Type must be application/json.",
    };
  }

  const secFetchSite = request.headers.get("sec-fetch-site")?.toLowerCase();
  if (secFetchSite && secFetchSite !== "same-origin") {
    return {
      ok: false,
      status: 403,
      error: "Cross-site requests are forbidden.",
    };
  }

  const trustedHosts = buildTrustedHostsSet(request);

  const incomingHost = request.headers.get("host")?.trim().toLowerCase();
  if (incomingHost && !trustedHosts.has(incomingHost)) {
    return {
      ok: false,
      status: 403,
      error: "Untrusted Host header.",
    };
  }

  const originHeader = request.headers.get("origin")?.trim();
  const refererHeader = request.headers.get("referer")?.trim();

  // Fail closed when both Origin and Referer are stripped/absent
  if (!originHeader && !refererHeader) {
    return {
      ok: false,
      status: 403,
      error: "Missing same-origin verification headers.",
    };
  }

  if (originHeader) {
    let originHost: string;
    try {
      const parsedOrigin = new URL(originHeader);
      if (
        parsedOrigin.protocol !== "https:" &&
        parsedOrigin.protocol !== "http:"
      ) {
        return {
          ok: false,
          status: 403,
          error: "Unsupported Origin scheme.",
        };
      }
      originHost = parsedOrigin.host.toLowerCase();
    } catch {
      return {
        ok: false,
        status: 403,
        error: "Malformed Origin header.",
      };
    }

    if (!trustedHosts.has(originHost)) {
      return {
        ok: false,
        status: 403,
        error: "Origin is not permitted.",
      };
    }
  } else if (refererHeader) {
    let refererHost: string;
    try {
      const parsedReferer = new URL(refererHeader);
      if (
        parsedReferer.protocol !== "https:" &&
        parsedReferer.protocol !== "http:"
      ) {
        return {
          ok: false,
          status: 403,
          error: "Unsupported Referer scheme.",
        };
      }
      refererHost = parsedReferer.host.toLowerCase();
    } catch {
      return {
        ok: false,
        status: 403,
        error: "Malformed Referer header.",
      };
    }

    if (!trustedHosts.has(refererHost)) {
      return {
        ok: false,
        status: 403,
        error: "Referer origin is not permitted.",
      };
    }
  }

  return { ok: true };
}

function exceedsJsonNestingDepth(jsonText: string, maxDepth: number): boolean {
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = 0; i < jsonText.length; i++) {
    const ch = jsonText.charCodeAt(i);

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === 92 /* \ */) {
        escaped = true;
      } else if (ch === 34 /* " */) {
        inString = false;
      }
      continue;
    }

    if (ch === 34 /* " */) {
      inString = true;
    } else if (ch === 123 /* { */ || ch === 91 /* [ */) {
      depth += 1;
      if (depth > maxDepth) return true;
    } else if (ch === 125 /* } */ || ch === 93 /* ] */) {
      depth = Math.max(0, depth - 1);
    }
  }

  return false;
}

const FORBIDDEN_PROTOTYPE_KEYS = new Set([
  "__proto__",
  "constructor",
  "prototype",
]);

function safeJsonReviver(key: string, value: unknown): unknown {
  if (FORBIDDEN_PROTOTYPE_KEYS.has(key)) {
    return undefined;
  }
  return value;
}

export type BoundedJsonObjectResult =
  | { readonly ok: true; readonly data: Record<string, unknown> }
  | { readonly ok: false; readonly status: 400 | 413; readonly error: string };

/**
 * Enforces strict byte ceiling, maximum structural nesting depth (default 12),
 * prototype-pollution key stripping, and plain JSON object root type.
 */
export async function readBoundedJson(
  request: Request,
  maxBytes = 32 * 1024,
  maxDepth = 12
): Promise<BoundedJsonObjectResult> {
  const rawContentLength = request.headers.get("content-length");
  if (rawContentLength !== null) {
    const parsedLength = Number(rawContentLength);
    if (!Number.isFinite(parsedLength) || parsedLength < 0) {
      return {
        ok: false,
        status: 400,
        error: "Invalid Content-Length header.",
      };
    }
    if (parsedLength > maxBytes) {
      return {
        ok: false,
        status: 413,
        error: `Payload too large. Maximum permitted request body is ${Math.floor(maxBytes / 1024)}KB.`,
      };
    }
  }

  if (!request.body) {
    return {
      ok: false,
      status: 400,
      error: "Request body is empty.",
    };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        totalBytes += value.byteLength;
        if (totalBytes > maxBytes) {
          await reader.cancel().catch(() => {});
          return {
            ok: false,
            status: 413,
            error: `Payload too large. Maximum permitted request body is ${Math.floor(maxBytes / 1024)}KB.`,
          };
        }
        chunks.push(value);
      }
    }
  } catch {
    return {
      ok: false,
      status: 400,
      error: "Failed to read request stream.",
    };
  }

  if (totalBytes === 0) {
    return {
      ok: false,
      status: 400,
      error: "Malformed JSON payload.",
    };
  }

  const merged = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(merged);
  } catch {
    return {
      ok: false,
      status: 400,
      error: "Invalid UTF-8 encoding.",
    };
  }

  if (exceedsJsonNestingDepth(text, maxDepth)) {
    return {
      ok: false,
      status: 400,
      error: "JSON nesting depth exceeded maximum permitted limit.",
    };
  }

  try {
    const parsed: unknown = JSON.parse(text, safeJsonReviver);
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      Array.isArray(parsed)
    ) {
      return {
        ok: false,
        status: 400,
        error: "Expected a JSON object payload.",
      };
    }
    return { ok: true, data: parsed as Record<string, unknown> };
  } catch {
    return {
      ok: false,
      status: 400,
      error: "Malformed JSON payload.",
    };
  }
}

interface RateLimitEntry {
  timestamps: number[];
  limit: number;
  windowMs: number;
}

const ipBuckets = new Map<string, RateLimitEntry>();
const DEFAULT_WINDOW_MS = 60_000;
const DEFAULT_MAX_REQUESTS = 5;
const MAX_TRACKED_BUCKETS = 1000;

export interface RateLimitCheckResult {
  readonly allowed: boolean;
  readonly remaining: number;
  readonly retryAfterSeconds: number;
}

function pruneExpiredBuckets(now: number): void {
  for (const [key, entry] of ipBuckets.entries()) {
    const cutoff = now - entry.windowMs;
    const active = entry.timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      ipBuckets.delete(key);
    } else {
      entry.timestamps = active;
    }
  }
}

/**
 * Non-mutating lockout check: verifies whether a bucket has ALREADY reached its
 * configured limit without consuming a token (used BEFORE authentication checks).
 */
export function peekRateLimit(
  bucketKey: string,
  maxRequests = DEFAULT_MAX_REQUESTS,
  windowMs = DEFAULT_WINDOW_MS
): RateLimitCheckResult {
  const existing = ipBuckets.get(bucketKey);
  if (!existing) {
    return {
      allowed: true,
      remaining: maxRequests,
      retryAfterSeconds: 0,
    };
  }

  const now = Date.now();
  const effectiveWindow = existing.windowMs || windowMs;
  const effectiveLimit = existing.limit || maxRequests;
  const windowStart = now - effectiveWindow;
  const active = existing.timestamps.filter((ts) => ts > windowStart);

  if (active.length === 0) {
    ipBuckets.delete(bucketKey);
    return {
      allowed: true,
      remaining: effectiveLimit,
      retryAfterSeconds: 0,
    };
  }

  existing.timestamps = active;

  if (active.length >= effectiveLimit) {
    const oldest = active[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + effectiveWindow - now) / 1000)
    );
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  return {
    allowed: true,
    remaining: Math.max(0, effectiveLimit - active.length),
    retryAfterSeconds: 0,
  };
}

export function checkRateLimit(
  bucketKey: string,
  maxRequests = DEFAULT_MAX_REQUESTS,
  windowMs = DEFAULT_WINDOW_MS
): RateLimitCheckResult {
  const now = Date.now();

  if (ipBuckets.size >= 500) {
    pruneExpiredBuckets(now);
  }

  const existingBucket = ipBuckets.get(bucketKey);

  if (!existingBucket && ipBuckets.size >= MAX_TRACKED_BUCKETS) {
    // Always prune all expired entries first
    pruneExpiredBuckets(now);

    if (ipBuckets.size >= MAX_TRACKED_BUCKETS) {
      // NEVER evict locked-out entries (compare each entry against its OWN entry.limit!)
      let evictedCount = 0;
      for (const [key, entry] of ipBuckets.entries()) {
        if (entry.timestamps.length < entry.limit) {
          ipBuckets.delete(key);
          evictedCount += 1;
          if (evictedCount >= 200) break;
        }
      }
    }

    if (ipBuckets.size >= MAX_TRACKED_BUCKETS) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.ceil(windowMs / 1000),
      };
    }
  }

  const bucket: RateLimitEntry = existingBucket ?? {
    timestamps: [],
    limit: maxRequests,
    windowMs,
  };
  bucket.limit = maxRequests;
  bucket.windowMs = windowMs;

  const windowStart = now - windowMs;
  bucket.timestamps = bucket.timestamps.filter((ts) => ts > windowStart);

  if (bucket.timestamps.length >= maxRequests) {
    const oldestInWindow = bucket.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestInWindow + windowMs - now) / 1000)
    );
    ipBuckets.set(bucketKey, bucket);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  bucket.timestamps.push(now);
  ipBuckets.set(bucketKey, bucket);

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - bucket.timestamps.length),
    retryAfterSeconds: 0,
  };
}

const recentLeadFingerprints = new Map<string, number>();
const DEDUP_TTL_MS = 60_000;
const MAX_FINGERPRINTS = 1000;
let fpOpsSinceSweep = 0;

function sweepExpiredFingerprints(now: number): void {
  for (const [key, expiresAt] of recentLeadFingerprints.entries()) {
    if (expiresAt <= now) {
      recentLeadFingerprints.delete(key);
    }
  }
}

export function claimLeadIdempotencySlot(
  email: string,
  scope: string,
  message: string,
  ttlMs = DEDUP_TTL_MS
): { readonly claimed: boolean; readonly release: () => void } {
  const now = Date.now();
  fpOpsSinceSweep += 1;

  if (fpOpsSinceSweep >= 64 && recentLeadFingerprints.size > 0) {
    fpOpsSinceSweep = 0;
    sweepExpiredFingerprints(now);
  }

  const canonical = `${email.trim().toLowerCase()}|${scope}|${message.trim().toLowerCase()}`;
  const fp = computeKeyedFingerprint(canonical);
  const existingExpiry = recentLeadFingerprints.get(fp);

  if (existingExpiry !== undefined && existingExpiry > now) {
    return {
      claimed: false,
      release: (): void => {},
    };
  }

  if (recentLeadFingerprints.size >= MAX_FINGERPRINTS) {
    // Sweep expired locks first so expired entries never evict an active lock
    sweepExpiredFingerprints(now);

    if (recentLeadFingerprints.size >= MAX_FINGERPRINTS) {
      const oldestKey = recentLeadFingerprints.keys().next().value;
      if (oldestKey !== undefined) {
        recentLeadFingerprints.delete(oldestKey);
      }
    }
  }

  recentLeadFingerprints.set(fp, now + ttlMs);

  return {
    claimed: true,
    release: (): void => {
      recentLeadFingerprints.delete(fp);
    },
  };
}
