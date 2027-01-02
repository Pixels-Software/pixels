import { SITE_CONFIG } from "@/utils/seo";

/**
 * PIXELS Incident Alert Service
 * Dispatches real-time critical error notifications to Telegram Bot & Resend
 */

export interface IncidentAlertPayload {
  readonly title: string;
  readonly severity?: "CRITICAL" | "HIGH" | "WARNING" | "INFO";
  readonly message: string;
  readonly context?: Readonly<Record<string, unknown>>;
  readonly timestamp?: string;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripHeaderBreaks(str: string): string {
  return str.replace(/[\r\n\u0000-\u001F\u007F]+/g, " ").trim();
}

export async function sendTelegramAlert(
  payload: IncidentAlertPayload
): Promise<boolean> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    return false;
  }

  const severityEmoji =
    payload.severity === "CRITICAL"
      ? "🔴"
      : payload.severity === "HIGH"
        ? "🟠"
        : payload.severity === "WARNING"
          ? "🟡"
          : "ℹ️";

  const timeString = payload.timestamp ?? new Date().toISOString();
  const env = process.env.NODE_ENV ?? "development";

  let html = `${severityEmoji} <b>[PIXELS SYSTEM ALERT]</b>\n`;
  html += `<b>Title:</b> ${escapeHtml(payload.title)}\n`;
  html += `<b>Severity:</b> ${payload.severity ?? "HIGH"}\n`;
  html += `<b>Environment:</b> <code>${escapeHtml(env)}</code>\n`;
  html += `<b>Time:</b> <code>${escapeHtml(timeString)}</code>\n\n`;
  html += `<b>Message:</b>\n<pre>${escapeHtml(payload.message.slice(0, 1000))}</pre>`;

  if (payload.context && Object.keys(payload.context).length > 0) {
    try {
      // Compact serialization prevents quadratic indentation memory amplification on nested objects
      const contextString = JSON.stringify(payload.context).slice(0, 500);
      html += `\n\n<b>Context:</b>\n<pre>${escapeHtml(contextString)}</pre>`;
    } catch {
      // Ignore serialization issues
    }
  }

  try {
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        chat_id: chatId,
        text: html,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });
    return res.ok;
  } catch (err) {
    console.error("[Alerts] Failed to dispatch Telegram alert:", err);
    return false;
  }
}

/**
 * Dispatches a formatted new client lead to Telegram Bot
 */
export async function sendContactLeadAlert(lead: {
  name: string;
  email: string;
  phone: string;
  company?: string;
  scope: string;
  budget: string;
  message: string;
  referenceCode: string;
}): Promise<boolean> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    console.warn("[Alerts] Telegram credentials not configured.");
    return false;
  }

  let html = `🚀 <b>[NEW CLIENT LEAD // PIXELS TECH]</b>\n\n`;
  html += `📋 <b>Ref:</b> <code>${escapeHtml(lead.referenceCode)}</code>\n`;
  html += `👤 <b>Name:</b> ${escapeHtml(lead.name)}\n`;
  html += `📧 <b>Email:</b> ${escapeHtml(lead.email)}\n`;
  html += `📞 <b>Phone:</b> <code>${escapeHtml(lead.phone)}</code>\n`;
  if (lead.company) html += `🏢 <b>Company:</b> ${escapeHtml(lead.company)}\n`;
  html += `🎯 <b>Service:</b> <code>${escapeHtml(lead.scope)}</code>\n`;
  html += `💰 <b>Budget:</b> ${escapeHtml(lead.budget)}\n\n`;
  html += `📝 <b>Brief / Message:</b>\n<pre>${escapeHtml(lead.message)}</pre>\n\n`;
  html += `⏰ <b>Timestamp:</b> <code>${new Date().toISOString()}</code>`;

  try {
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        chat_id: chatId,
        text: html,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });
    return res.ok;
  } catch (err) {
    console.error("[Alerts] Failed to send contact lead to Telegram:", err);
    return false;
  }
}

/**
 * Dispatches a formatted new client lead email via Resend REST API
 */
export async function sendContactLeadEmail(lead: {
  name: string;
  email: string;
  phone: string;
  company?: string;
  scope: string;
  budget: string;
  message: string;
  referenceCode: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.warn("[Alerts] RESEND_API_KEY not configured.");
    return false;
  }

  const toEmail = stripHeaderBreaks(
    process.env.CONTACT_TO_EMAIL?.trim() || SITE_CONFIG.email
  ).toLowerCase();
  const fromAddress = stripHeaderBreaks(
    process.env.RESEND_FROM_EMAIL?.trim() || "onboarding@resend.dev"
  );
  const safeSenderName =
    stripHeaderBreaks(lead.name).replace(/[<>"]/g, "").trim() || "Client";
  const fromEmail = fromAddress.includes("<")
    ? fromAddress
    : `${safeSenderName} via PIXELS <${fromAddress}>`;

  const cleanReplyTo = stripHeaderBreaks(lead.email);
  const subject = stripHeaderBreaks(
    `[${lead.referenceCode}] New Project Inquiry — ${lead.name} (${lead.scope})`
  );

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #1C1C1C; background: #F4F4F2; color: #1C1C1C;">
      <div style="background: #1C1C1C; color: #FFFFFF; padding: 20px 24px;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.16em; color: #69984b; font-weight: bold;">NEW CLIENT INQUIRY // ${escapeHtml(lead.referenceCode)}</p>
        <h2 style="margin: 6px 0 0; font-size: 20px; text-transform: uppercase;">${escapeHtml(lead.name)}</h2>
      </div>
      <div style="padding: 24px; background: #FFFFFF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; font-weight: bold; width: 130px;">Email:</td><td><a href="mailto:${escapeHtml(cleanReplyTo)}">${escapeHtml(cleanReplyTo)}</a></td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Phone:</td><td>${escapeHtml(lead.phone)}</td></tr>
          ${lead.company ? `<tr><td style="padding: 8px 0; font-weight: bold;">Company:</td><td>${escapeHtml(lead.company)}</td></tr>` : ""}
          <tr><td style="padding: 8px 0; font-weight: bold;">Service:</td><td>${escapeHtml(lead.scope)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Budget:</td><td>${escapeHtml(lead.budget)}</td></tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #F4F4F2; border-left: 3px solid #69984b;">
          <p style="margin: 0 0 8px; font-size: 12px; font-weight: bold; text-transform: uppercase;">Project Brief</p>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(lead.message)}</p>
        </div>
      </div>
    </div>
  `.trim();

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(7000),
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: cleanReplyTo,
        subject,
        html,
      }),
    });

    if (!res.ok) {
      const rawErrorText = await res.text().catch(() => "");
      const safeErrorPreview = stripHeaderBreaks(rawErrorText.slice(0, 300));
      console.error("[Alerts] Resend email error:", res.status, safeErrorPreview);
      return false;
    }

    console.info("[Alerts] Resend email sent successfully to", toEmail);
    return true;
  } catch (err) {
    console.error("[Alerts] Failed to send contact lead email:", err);
    return false;
  }
}

/**
 * Dispatches an incident alert to configured Telegram channel
 */
export async function dispatchAlert(
  payload: IncidentAlertPayload
): Promise<void> {
  await sendTelegramAlert(payload);
}
