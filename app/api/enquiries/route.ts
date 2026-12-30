import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { enquirySchema } from "@/lib/validation/enquiry";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT_PER_HOUR = 5;
const MIN_COMPLETION_MS = 2500;

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex");
}

const GENERIC_ERROR = {
  error:
    "We could not send your enquiry just now. Please check the details and try again.",
};

/**
 * Public enquiry submission.
 * Validates server-side, applies timing + honeypot + IP rate limiting,
 * then writes to `enquiries` with the service-role client (RLS has no
 * public write policy). Never returns internal DB details to the client.
 */
export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(GENERIC_ERROR, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form and try again." },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Honeypot tripped — pretend success-shaped failure without details.
  if (data.companyWebsite) {
    return NextResponse.json(GENERIC_ERROR, { status: 400 });
  }

  // Timing check: humans need a few seconds to complete the form.
  if (data.startedAt && Date.now() - data.startedAt < MIN_COMPLETION_MS) {
    return NextResponse.json(GENERIC_ERROR, { status: 400 });
  }

  const supabase = createAdminClient();
  const ipHash = hashIp(clientIp(request));
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();

  const { count, error: countError } = await supabase
    .from("rate_limit_events")
    .select("*", { count: "exact", head: true })
    .eq("action", "enquiry")
    .eq("ip_hash", ipHash)
    .gte("created_at", oneHourAgo);

  if (countError) {
    console.error("enquiry rate-limit check failed", countError.message);
    return NextResponse.json(
      { error: "The enquiry form is temporarily unavailable. Please try again shortly." },
      { status: 503 },
    );
  }

  if ((count ?? 0) >= RATE_LIMIT_PER_HOUR) {
    return NextResponse.json(
      { error: "Too many recent submissions. Please wait a little while and try again." },
      { status: 429 },
    );
  }

  const { error: rateError } = await supabase.from("rate_limit_events").insert({
    action: "enquiry",
    ip_hash: ipHash,
  });
  if (rateError) {
    console.error("enquiry rate-limit record failed", rateError.message);
  }

  const { error: insertError } = await supabase.from("enquiries").insert({
    name: data.name,
    email: data.email,
    phone: data.phone ? data.phone : null,
    service_interest: data.service,
    budget_range: data.budget ? data.budget : null,
    preferred_contact_method: data.preferredContact,
    message: data.message,
    status: "new",
    source_path: "/contact",
    ip_hash: ipHash,
  });

  if (insertError) {
    console.error("enquiry insert failed", insertError.message);
    return NextResponse.json(
      { error: "The enquiry form is temporarily unavailable. Please try again shortly." },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
