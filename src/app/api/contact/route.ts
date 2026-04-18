import { NextResponse } from "next/server";
import { Resend } from "resend";
import { headers } from "next/headers";
import { validateIntakeBody, sanitizeSingleLine, INTAKE_LIMITS } from "@/lib/intake-form";

const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const attemptLog = new Map<string, number[]>();

function clientIp(h: Headers): string {
  const xff = h.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  return h.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;
  const prev = attemptLog.get(ip) ?? [];
  const recent = prev.filter((t) => t > windowStart);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) return true;
  recent.push(now);
  attemptLog.set(ip, recent);
  return false;
}

export async function POST(req: Request) {
  const h = await headers();
  const ip = clientIp(h);

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Expected JSON body." }, { status: 400 });
  }

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a minute and try again." },
      { status: 429 },
    );
  }

  const honeypot =
    typeof json === "object" && json !== null && "honeypot" in json
      ? String((json as Record<string, unknown>).honeypot ?? "").trim()
      : "";

  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  const parsed = validateIntakeBody(json);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, error: parsed.error }, { status: parsed.status });
  }

  const { callSign, techStack, symptoms, sourceRoute } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.CONTACT_FORM_TO_EMAIL;

  if (!apiKey || !from || !to) {
    return NextResponse.json(
      { ok: false, error: "Server email is not configured. Please try again later." },
      { status: 503 },
    );
  }

  const subjectCall = sanitizeSingleLine(callSign, INTAKE_LIMITS.callSign);
  const subjectStack = sanitizeSingleLine(techStack, INTAKE_LIMITS.techStack);
  const subject = `[Code Blue Intake] ${subjectCall} — ${subjectStack}`;

  const submittedAt = new Date().toISOString();

  const text = [
    `Call Sign: ${callSign}`,
    `Tech Stack: ${techStack}`,
    "",
    "Symptoms:",
    symptoms,
    "",
    `Submitted At: ${submittedAt}`,
    `Source: ${sourceRoute}`,
  ].join("\n");

  const resend = new Resend(apiKey);

  const { data, error } = await resend.emails.send({
    from,
    to: [to],
    subject,
    text,
  });

  if (error) {
    console.error("[intake] Resend error:", error);
    return NextResponse.json(
      { ok: false, error: "Could not deliver transmission. Please try again or use WhatsApp." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, id: data?.id ?? null });
}
