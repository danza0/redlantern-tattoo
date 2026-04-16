import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1).max(120),
  phone: z.string().max(30).optional(),
  email: z.string().email().max(200),
  requestType: z.enum(["appointment", "consultation", "price_quote", "other"]),
  artist: z.string().max(50).optional(),
  message: z.string().min(10).max(2000),
  _honeypot: z.string().max(0),
});

const REQUEST_TYPE_LABELS: Record<string, string> = {
  appointment: "Request an Appointment",
  consultation: "Request a Consultation",
  price_quote: "Request a Price Quote",
  other: "Other",
};

// Simple in-memory rate limiter (5 requests per IP per 10 minutes)
const rateMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

function checkRateLimit(ip: string): { allowed: boolean } {
  const now = Date.now();
  const entry = rateMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true };
  }

  if (entry.count >= RATE_LIMIT) {
    return { allowed: false };
  }

  entry.count += 1;
  return { allowed: true };
}

export async function POST(req: NextRequest) {
  // Rate limiting
  const ip = getClientIp(req);
  const { allowed } = checkRateLimit(ip);
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a few minutes before trying again." },
      { status: 429 }
    );
  }

  // Parse + validate
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  // Honeypot — silently discard
  if (parsed.data._honeypot !== "") {
    return NextResponse.json({ ok: true });
  }

  const { name, phone, email, requestType, artist, message } = parsed.data;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!to) {
    console.error("[contact] CONTACT_TO_EMAIL env var not set");
    return NextResponse.json(
      { error: "Email delivery is not configured. Please call us directly." },
      { status: 500 }
    );
  }

  const requestLabel = REQUEST_TYPE_LABELS[requestType] ?? requestType;
  const artistLabel = artist ? ` (preferred artist: ${artist})` : "";

  const subject = `[Red Lantern] ${requestLabel}${artistLabel} from ${name}`;
  const text = `
New contact form submission from Red Lantern Tattoo & Piercing website.

Name: ${name}
Phone: ${phone ?? "Not provided"}
Email: ${email}
Request Type: ${requestLabel}
Preferred Artist: ${artist ?? "No preference"}

Message:
${message}
  `.trim();

  // Try Resend if configured
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(resendKey);

      const { error } = await resend.emails.send({
        from: "Red Lantern Contact <noreply@redlanterntattoo.com>",
        to,
        replyTo: email,
        subject,
        text,
        html: `<pre style="font-family: sans-serif; white-space: pre-wrap;">${text.replace(/</g, "&lt;")}</pre>`,
      });

      if (error) {
        console.error("[contact] Resend error:", error);
        return NextResponse.json(
          { error: "Failed to send message. Please try again or call us directly." },
          { status: 500 }
        );
      }

      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("[contact] Resend import/send failed:", err);
      return NextResponse.json(
        { error: "Failed to send message. Please try again or call us directly." },
        { status: 500 }
      );
    }
  }

  // Nodemailer fallback if SMTP env vars are set
  const smtpHost = process.env.SMTP_HOST;
  if (smtpHost) {
    try {
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.default.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT ?? 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM ?? `Red Lantern Contact <noreply@redlanterntattoo.com>`,
        to,
        replyTo: email,
        subject,
        text,
      });

      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("[contact] Nodemailer error:", err);
      return NextResponse.json(
        { error: "Failed to send message. Please try again or call us directly." },
        { status: 500 }
      );
    }
  }

  // No mail provider configured — log and return success in dev
  if (process.env.NODE_ENV === "development") {
    console.log("[contact] DEV mode — would have sent:", { subject, text });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json(
    { error: "Email delivery is not configured." },
    { status: 500 }
  );
}
