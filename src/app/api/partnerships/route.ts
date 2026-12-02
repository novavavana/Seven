import { NextRequest, NextResponse } from "next/server";
import { partnershipSchema } from "@/lib/validation";
import {
  checkSubmissionRateLimit,
  persistPartnershipEnquiry,
} from "@/lib/submissions";

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";

  if (!checkSubmissionRateLimit(`partnership:${clientIp}`, 6, 60_000)) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        message: "Too many attempts. Please wait a minute before trying again.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_JSON",
        message: "Invalid request payload.",
      },
      { status: 400 }
    );
  }

  const parsed = partnershipSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      if (!fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }

    if (fieldErrors.companyFax) {
      return NextResponse.json(
        {
          ok: false,
          code: "SPAM_REJECTED",
          message: "Submission could not be verified.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const result = await persistPartnershipEnquiry(parsed.data);
    return NextResponse.json(result, { status: result.status });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "SERVER_ERROR",
        message: "An unexpected error occurred while processing your enquiry.",
      },
      { status: 500 }
    );
  }
}
