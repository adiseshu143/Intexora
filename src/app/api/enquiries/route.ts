import { NextRequest, NextResponse } from "next/server";
import { isSpamSubmission, validateEnquiryInput } from "@/lib/validation";
import { checkRateLimit, deliverEnquiry } from "@/lib/enquiries";

export async function POST(request: NextRequest) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "local-client";

    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        { ok: false, error: "Too many enquiry requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;

    if (isSpamSubmission(body.website, body.submittedAt)) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected by spam protection." },
        { status: 400 }
      );
    }

    const validation = validateEnquiryInput(body);
    if (!validation.valid || !validation.sanitized) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted form fields.",
          fieldErrors: validation.errors,
        },
        { status: 400 }
      );
    }

    const delivery = await deliverEnquiry(validation.sanitized);

    if (delivery.integrationPending) {
      return NextResponse.json(
        {
          ok: false,
          integrationPending: true,
          error: delivery.error,
        },
        { status: 503 }
      );
    }

    if (!delivery.delivered) {
      return NextResponse.json(
        {
          ok: false,
          error: delivery.error || "Unable to deliver your enquiry at this time.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thank you. Your project enquiry has been sent to Intexora Global.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
