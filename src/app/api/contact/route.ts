import { NextResponse, type NextRequest } from "next/server";
import { sendContactLeadAlert, sendContactLeadEmail } from "@/lib/alerts";
import {
  checkRateLimit,
  claimLeadIdempotencySlot,
  cleanMultiLineText,
  cleanSingleLineText,
  contactFormSchema,
  extractClientIp,
  isHoneypotTriggered,
  readBoundedJson,
  verifyJsonSameOrigin,
} from "@/lib/security";
import { generateReferenceCode } from "@/utils/formatters";
import type { ContactApiResponse } from "@/types";

const MAX_CONTACT_BODY_BYTES = 32 * 1024;

export async function POST(
  request: NextRequest
): Promise<NextResponse<ContactApiResponse>> {
  const originCheck = verifyJsonSameOrigin(request);
  if (!originCheck.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: originCheck.error,
      },
      {
        status: originCheck.status,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  const clientIp = extractClientIp(request);

  // Outer flood shield (25 req/min) protects JSON parsing while preventing honeypot bots
  // on shared mobile CG-NAT IPs from burning the 5 req/min human dispatch quota.
  const outerFlood = checkRateLimit(`contact-flood:${clientIp}`, 25, 60_000);
  if (!outerFlood.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Rate limit exceeded. Retry in ${outerFlood.retryAfterSeconds}s or contact PIXLES.INQUIRY@GMAIL.COM directly.`,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(outerFlood.retryAfterSeconds),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  const bodyResult = await readBoundedJson(request, MAX_CONTACT_BODY_BYTES);
  if (!bodyResult.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: bodyResult.error,
      },
      {
        status: bodyResult.status,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  const rawBody = bodyResult.data;

  if (
    typeof rawBody === "object" &&
    rawBody !== null &&
    "websiteHoneypot" in rawBody &&
    typeof (rawBody as Record<string, unknown>).websiteHoneypot === "string" &&
    isHoneypotTriggered((rawBody as Record<string, string>).websiteHoneypot)
  ) {
    // Silent honeypot sink — does NOT consume the 5 req/min human lead bucket
    return NextResponse.json(
      {
        ok: true,
        referenceCode: generateReferenceCode("PXL"),
        timestamp: new Date().toISOString(),
        message: "Specification logged.",
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  // Strict human lead rate limit (5 req/min)
  const rateStatus = checkRateLimit(`contact-lead:${clientIp}`, 5, 60_000);
  if (!rateStatus.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Rate limit exceeded. Retry in ${rateStatus.retryAfterSeconds}s or contact PIXLES.INQUIRY@GMAIL.COM directly.`,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateStatus.retryAfterSeconds),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  const parsed = contactFormSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = [];
      }
      fieldErrors[key].push(issue.message);
    }

    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed for one or more specification fields.",
        fieldErrors,
      },
      {
        status: 422,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  const cleanedRecord = {
    name: cleanSingleLineText(parsed.data.name),
    email: cleanSingleLineText(parsed.data.email),
    phone: cleanSingleLineText(parsed.data.phone),
    company: cleanSingleLineText(parsed.data.company),
    scope: parsed.data.scope,
    budget: parsed.data.budget,
    message: cleanMultiLineText(parsed.data.message),
  };

  // Atomic synchronous duplicate-submission lock (blocks concurrent Promise.all race bombs)
  const idempotency = claimLeadIdempotencySlot(
    cleanedRecord.email,
    cleanedRecord.scope,
    cleanedRecord.message
  );
  if (!idempotency.claimed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "This exact project brief was already received moments ago. Our team will respond within 24h.",
      },
      {
        status: 409,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  const referenceCode = generateReferenceCode("PXL");

  const leadPayload = {
    ...cleanedRecord,
    referenceCode,
  };

  const hasConfiguredChannel = Boolean(
    process.env.RESEND_API_KEY?.trim() ||
      (process.env.TELEGRAM_BOT_TOKEN?.trim() &&
        process.env.TELEGRAM_CHAT_ID?.trim())
  );

  const [emailResult, telegramResult] = await Promise.allSettled([
    sendContactLeadEmail(leadPayload),
    sendContactLeadAlert(leadPayload),
  ]);

  const emailDelivered =
    emailResult.status === "fulfilled" && emailResult.value === true;
  const telegramDelivered =
    telegramResult.status === "fulfilled" && telegramResult.value === true;

  if (hasConfiguredChannel && !emailDelivered && !telegramDelivered) {
    // Release idempotency slot so the client can legitimately retry after transient outage
    idempotency.release();
    console.error(
      "[Contact Route] Both Email and Telegram delivery failed for ref:",
      referenceCode
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "Dispatch service temporarily unreachable. Please contact PIXLES.INQUIRY@GMAIL.COM or WhatsApp directly.",
      },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      referenceCode,
      timestamp: new Date().toISOString(),
      message: `Brief registered for ${cleanedRecord.name} (${cleanedRecord.scope}). Principal response within 24h.`,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
        "X-RateLimit-Remaining": String(rateStatus.remaining),
      },
    }
  );
}
