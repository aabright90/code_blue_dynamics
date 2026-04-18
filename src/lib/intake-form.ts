export const INTAKE_LIMITS = {
  callSign: 120,
  techStack: 200,
  symptoms: 8000,
} as const;

export type IntakePayload = {
  callSign: string;
  techStack: string;
  symptoms: string;
  honeypot: string;
  sourceRoute: string;
};

function stripControlChars(s: string): string {
  return s.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "");
}

/** Plain-text safe: no HTML-ish brackets, trimmed, max length. */
export function sanitizeMultiline(input: string, max: number): string {
  let s = stripControlChars(String(input ?? ""));
  s = s.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  s = s.replace(/[<>]/g, "");
  s = s.trim();
  if (s.length > max) s = s.slice(0, max);
  return s;
}

/** Single line for subjects / headers. */
export function sanitizeSingleLine(input: string, max: number): string {
  const s = sanitizeMultiline(input.replace(/[\n\r]+/g, " "), max);
  return s.replace(/\s+/g, " ").trim().slice(0, max);
}

export function sanitizeSourceRoute(input: string): string {
  const raw = stripControlChars(String(input ?? "")).trim();
  if (!raw.startsWith("/") || raw.length > 256) return "/";
  if (raw.includes("..") || raw.includes("//")) return "/";
  return raw.slice(0, 256);
}

export type IntakeValidation =
  | { ok: true; data: { callSign: string; techStack: string; symptoms: string; sourceRoute: string } }
  | { ok: false; error: string; status: number };

export function validateIntakeBody(body: unknown): IntakeValidation {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request body.", status: 400 };
  }
  const o = body as Record<string, unknown>;

  const callSign = sanitizeMultiline(String(o.callSign ?? ""), INTAKE_LIMITS.callSign);
  const techStack = sanitizeMultiline(String(o.techStack ?? ""), INTAKE_LIMITS.techStack);
  const symptoms = sanitizeMultiline(String(o.symptoms ?? ""), INTAKE_LIMITS.symptoms);
  const sourceRoute = sanitizeSourceRoute(String(o.sourceRoute ?? "/"));

  if (!callSign) {
    return { ok: false, error: "Call sign is required.", status: 400 };
  }
  if (!techStack) {
    return { ok: false, error: "Tech stack is required.", status: 400 };
  }
  if (!symptoms) {
    return { ok: false, error: "Describe the symptoms — that field is required.", status: 400 };
  }

  return { ok: true, data: { callSign, techStack, symptoms, sourceRoute } };
}
