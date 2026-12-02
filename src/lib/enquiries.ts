import { EnquiryPayload } from "@/types/enquiry";

export interface DeliveryResult {
  delivered: boolean;
  integrationPending?: boolean;
  error?: string;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 6;
const requestLog = new Map<string, number[]>();

export function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(clientKey) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    requestLog.set(clientKey, timestamps);
    return false;
  }
  timestamps.push(now);
  requestLog.set(clientKey, timestamps);
  return true;
}

export async function deliverEnquiry(payload: EnquiryPayload): Promise<DeliveryResult> {
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  const resendApiKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "noreply@intexoraglobal.com";

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "intexora-global-website",
          receivedAt: new Date().toISOString(),
          payload,
        }),
      });
      if (!response.ok) {
        return {
          delivered: false,
          error: `Webhook delivery failed with status ${response.status}.`,
        };
      }
      return { delivered: true };
    } catch {
      return {
        delivered: false,
        error: "Unable to connect to the configured enquiry webhook endpoint.",
      };
    }
  }

  if (resendApiKey && recipientEmail) {
    try {
      const lines = [
        `Full Name: ${payload.fullName}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone || "Not provided"}`,
        `Company: ${payload.companyName || "Not provided"}`,
        `Solution Category: ${payload.category}`,
        `Interested Solution: ${payload.solutionName} (${payload.solutionSlug})`,
        `Estimated Budget: ${payload.budget || "Not specified"}`,
        `Preferred Timeline: ${payload.timeline || "Not specified"}`,
        `Project Requirements:\n${payload.requirements}`,
        payload.additionalMessage ? `Additional Notes:\n${payload.additionalMessage}` : "",
      ]
        .filter(Boolean)
        .join("\n\n");

      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipientEmail],
          subject: `New Project Enquiry (${payload.solutionName}) — Intexora Global`,
          text: lines,
        }),
      });

      if (!response.ok) {
        return {
          delivered: false,
          error: `Email delivery service returned status ${response.status}.`,
        };
      }
      return { delivered: true };
    } catch {
      return {
        delivered: false,
        error: "Unable to connect to the configured email delivery service.",
      };
    }
  }

  return {
    delivered: false,
    integrationPending: true,
    error:
      "Automated enquiry delivery integration is currently pending configuration. Your inputs were validated, but no backend email or CRM transport is configured yet. Please email contact@intexoraglobal.com directly.",
  };
}
