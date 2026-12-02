import { PartnershipValidated, WaitlistValidated } from "@/lib/validation";

export type SubmissionResult =
  | {
      ok: true;
      status: 201;
      message: string;
    }
  | {
      ok: false;
      status: 409 | 502 | 503;
      code:
        | "DUPLICATE_EMAIL"
        | "PERSISTENCE_NOT_CONFIGURED"
        | "UPSTREAM_ERROR";
      message: string;
    };

/**
 * Simple in-memory sliding-window rate limiter per IP for basic abuse protection.
 * Note: In multi-instance serverless deployments, pair with edge/WAF rate limiting.
 */
const rateBucket = new Map<string, { count: number; resetAt: number }>();

export function checkSubmissionRateLimit(
  key: string,
  limit = 10,
  windowMs = 60_000
): boolean {
  const now = Date.now();
  const existing = rateBucket.get(key);

  if (!existing || existing.resetAt <= now) {
    rateBucket.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (existing.count >= limit) {
    return false;
  }

  existing.count += 1;
  return true;
}

export function isPersistenceConfigured(): boolean {
  const hasSupabase = Boolean(
    process.env.SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
  const hasWebhook = Boolean(process.env.SUBMISSIONS_WEBHOOK_URL?.trim());
  return hasSupabase || hasWebhook;
}

async function postToSupabase(
  table: "waitlist_submissions" | "partnership_enquiries",
  payload: Record<string, unknown>
): Promise<Response> {
  const baseUrl = process.env.SUPABASE_URL!.trim().replace(/\/+$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!.trim();

  return fetch(`${baseUrl}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
}

async function postToWebhook(
  kind: "waitlist" | "partnership",
  payload: Record<string, unknown>
): Promise<Response> {
  const url = process.env.SUBMISSIONS_WEBHOOK_URL!.trim();
  const secret = process.env.SUBMISSIONS_WEBHOOK_SECRET?.trim();

  return fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(secret ? { "x-seven-webhook-secret": secret } : {}),
    },
    body: JSON.stringify({
      type: kind,
      receivedAt: new Date().toISOString(),
      data: payload,
    }),
    cache: "no-store",
  });
}

export async function persistWaitlistSubmission(
  data: WaitlistValidated
): Promise<SubmissionResult> {
  if (!isPersistenceConfigured()) {
    return {
      ok: false,
      status: 503,
      code: "PERSISTENCE_NOT_CONFIGURED",
      message:
        "Your details passed validation, but waitlist database persistence is not yet configured in this environment. No submission was saved.",
    };
  }

  const record = {
    full_name: data.fullName,
    email: data.email,
    phone: data.phone || null,
    interest_area: data.interestArea || null,
    consent_accepted: data.consent,
    source: "public_website",
  };

  if (
    process.env.SUPABASE_URL?.trim() &&
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  ) {
    const res = await postToSupabase("waitlist_submissions", record);

    if (res.status === 409) {
      return {
        ok: false,
        status: 409,
        code: "DUPLICATE_EMAIL",
        message:
          "This email address is already registered on the SEVEN waitlist.",
      };
    }

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      if (text.includes("23505") || text.toLowerCase().includes("duplicate")) {
        return {
          ok: false,
          status: 409,
          code: "DUPLICATE_EMAIL",
          message:
            "This email address is already registered on the SEVEN waitlist.",
        };
      }
      return {
        ok: false,
        status: 502,
        code: "UPSTREAM_ERROR",
        message:
          "We could not complete your waitlist registration right now. Please try again shortly.",
      };
    }

    return {
      ok: true,
      status: 201,
      message:
        "You have been added to the SEVEN waitlist. We will share updates as development milestones are reached.",
    };
  }

  const webhookRes = await postToWebhook("waitlist", record);
  if (webhookRes.status === 409) {
    return {
      ok: false,
      status: 409,
      code: "DUPLICATE_EMAIL",
      message:
        "This email address is already registered on the SEVEN waitlist.",
    };
  }
  if (!webhookRes.ok) {
    return {
      ok: false,
      status: 502,
      code: "UPSTREAM_ERROR",
      message:
        "We could not complete your waitlist registration right now. Please try again shortly.",
    };
  }

  return {
    ok: true,
    status: 201,
    message:
      "You have been added to the SEVEN waitlist. We will share updates as development milestones are reached.",
  };
}

export async function persistPartnershipEnquiry(
  data: PartnershipValidated
): Promise<SubmissionResult> {
  if (!isPersistenceConfigured()) {
    return {
      ok: false,
      status: 503,
      code: "PERSISTENCE_NOT_CONFIGURED",
      message:
        "Your enquiry passed validation, but backend storage is not yet configured in this environment. No enquiry was saved.",
    };
  }

  const record = {
    organisation_name: data.organisationName,
    contact_name: data.contactName,
    business_email: data.businessEmail,
    category: data.category,
    message: data.message,
    consent_accepted: data.consent,
    source: "public_website",
  };

  if (
    process.env.SUPABASE_URL?.trim() &&
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  ) {
    const res = await postToSupabase("partnership_enquiries", record);
    if (!res.ok) {
      return {
        ok: false,
        status: 502,
        code: "UPSTREAM_ERROR",
        message:
          "We could not submit your partnership enquiry right now. Please try again shortly.",
      };
    }

    return {
      ok: true,
      status: 201,
      message:
        "Thank you. Your partnership enquiry has been recorded for review by the SEVEN team.",
    };
  }

  const webhookRes = await postToWebhook("partnership", record);
  if (!webhookRes.ok) {
    return {
      ok: false,
      status: 502,
      code: "UPSTREAM_ERROR",
      message:
        "We could not submit your partnership enquiry right now. Please try again shortly.",
    };
  }

  return {
    ok: true,
    status: 201,
    message:
      "Thank you. Your partnership enquiry has been recorded for review by the SEVEN team.",
  };
}
