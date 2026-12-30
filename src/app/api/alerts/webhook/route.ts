import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { dispatchAlert } from "@/lib/alerts";
import {
  checkRateLimit,
  cleanMultiLineText,
  cleanSingleLineText,
  extractClientIp,
  readBoundedJson,
} from "@/lib/security";

export const dynamic = "force-dynamic";

const MAX_WEBHOOK_BODY_BYTES = 32 * 1024;
const MAX_WEBHOOK_JSON_DEPTH = 8;
const SAFE_HOSTNAME_REGEX = /^[a-zA-Z0-9.-]{1,253}$/;

const genericAlertSchema = z
  .object({
    title: z
      .string()
      .transform((v) => cleanSingleLineText(v))
      .pipe(z.string().min(1).max(200)),
    message: z
      .string()
      .transform((v) => cleanMultiLineText(v))
      .pipe(z.string().min(1).max(2000)),
    severity: z.enum(["CRITICAL", "HIGH", "WARNING", "INFO"]).optional(),
    context: z
      .record(z.string().max(64), z.unknown())
      .refine((obj) => Object.keys(obj).length <= 20, {
        message: "Context cannot exceed 20 keys.",
      })
      .optional(),
  })
  .strict();

function isSecretMatch(provided: string | null, expected: string): boolean {
  if (!provided) return false;
  const providedDigest = createHash("sha256").update(provided, "utf8").digest();
  const expectedDigest = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(providedDigest, expectedDigest);
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const clientIp = extractClientIp(request);
  const secret = process.env.ALERTS_WEBHOOK_SECRET?.trim();
  const authHeader = request.headers.get("x-alerts-secret");

  if (!secret || !isSecretMatch(authHeader, secret)) {
    const failRate = checkRateLimit(`webhook-auth:${clientIp}`, 5, 60_000);
    if (!failRate.allowed) {
      return NextResponse.json(
        { ok: false, error: "Too many failed authentication attempts" },
        {
          status: 429,
          headers: {
            "Retry-After": String(failRate.retryAfterSeconds),
            "Cache-Control": "no-store",
          },
        }
      );
    }

    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.startsWith("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Unsupported Media Type" },
      { status: 415, headers: { "Cache-Control": "no-store" } }
    );
  }

  const rateStatus = checkRateLimit(`webhook:${clientIp}`, 20, 60_000);
  if (!rateStatus.allowed) {
    return NextResponse.json(
      { ok: false, error: "Rate limit exceeded" },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateStatus.retryAfterSeconds),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  const bodyResult = await readBoundedJson(
    request,
    MAX_WEBHOOK_BODY_BYTES,
    MAX_WEBHOOK_JSON_DEPTH
  );
  if (!bodyResult.ok) {
    return NextResponse.json(
      { ok: false, error: bodyResult.error },
      { status: bodyResult.status, headers: { "Cache-Control": "no-store" } }
    );
  }

  const body = bodyResult.data;

  // Handle Vercel Deployment Webhooks
  if (body.type && typeof body.type === "string") {
    const eventType = cleanSingleLineText(body.type);

    if (
      eventType === "deployment.error" ||
      eventType === "deployment.canceled" ||
      eventType === "deployment-error"
    ) {
      const rawPayload = body.payload;
      const payloadObj =
        typeof rawPayload === "object" &&
        rawPayload !== null &&
        !Array.isArray(rawPayload)
          ? (rawPayload as Record<string, unknown>)
          : {};
      const rawDep = payloadObj.deployment;
      const deploymentObj =
        typeof rawDep === "object" && rawDep !== null && !Array.isArray(rawDep)
          ? (rawDep as Record<string, unknown>)
          : payloadObj;

      const name = cleanSingleLineText(
        String(deploymentObj.name ?? "PIXELS")
      ).slice(0, 100);
      const rawUrl = String(deploymentObj.url ?? "unknown").trim();
      const safeHost = SAFE_HOSTNAME_REGEX.test(rawUrl)
        ? rawUrl
        : "redacted-host";
      const rawMeta = deploymentObj.meta;
      const meta =
        typeof rawMeta === "object" &&
        rawMeta !== null &&
        !Array.isArray(rawMeta)
          ? (rawMeta as Record<string, unknown>)
          : {};

      const commitMsg = cleanSingleLineText(
        String(meta.githubCommitMessage ?? "N/A")
      ).slice(0, 200);
      const commitRef = cleanSingleLineText(
        String(meta.githubCommitRef ?? "N/A")
      ).slice(0, 100);

      await dispatchAlert({
        title: `Vercel Deployment Failed [${eventType}]`,
        severity: "CRITICAL",
        message: `Project ${name} failed during deployment on URL https://${safeHost}.\nCommit: ${commitMsg}\nBranch: ${commitRef}`,
        context: {
          deploymentId: String(deploymentObj.id ?? "unknown").slice(0, 80),
          target: String(deploymentObj.target ?? "unknown").slice(0, 40),
          url: safeHost,
        },
      });

      return NextResponse.json(
        { ok: true, forwarded: true },
        { headers: { "Cache-Control": "no-store" } }
      );
    }
  }

  // Handle Generic Incident or Uptime Monitor Payloads (strictly validated)
  const parsedGeneric = genericAlertSchema.safeParse(body);
  if (!parsedGeneric.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid alert payload schema" },
      { status: 422, headers: { "Cache-Control": "no-store" } }
    );
  }

  await dispatchAlert({
    title: parsedGeneric.data.title,
    severity: parsedGeneric.data.severity ?? "HIGH",
    message: parsedGeneric.data.message,
    context: parsedGeneric.data.context,
  });

  return NextResponse.json(
    { ok: true, delivered: true },
    { headers: { "Cache-Control": "no-store" } }
  );
}
