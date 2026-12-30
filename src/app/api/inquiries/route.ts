import { db } from "@/lib/store";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { inquirySchema } from "@/lib/inquiry-schema";
import { SITE } from "@/content/site";

// Lightweight per-IP rate limiter (best-effort in-process protection)
const rateMap = new Map<string, { count: number; resetAt: number }>();
const MAX_PER_WINDOW = 6;
const WINDOW_MS = 10 * 60 * 1000;

function checkRateLimit(ip: string) {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || entry.resetAt < now) {
    rateMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_PER_WINDOW) return false;
  entry.count += 1;
  return true;
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildEmailHtml(data: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  projectType: string;
  budgetRange: string;
  engagementModel: string;
  description: string;
  referenceId: string;
}) {
  return `
  <div style="font-family:Inter,Arial,sans-serif;background:#09090b;color:#f4f4f5;padding:28px;border-radius:12px;max-width:640px">
    <p style="font-family:monospace;color:#ff741f;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;margin:0 0 8px">New Vortexcubes Project Inquiry</p>
    <h2 style="margin:0 0 18px;font-size:22px;color:#fff">${escapeHtml(data.projectType)}</h2>
    <table style="width:100%;border-collapse:collapse;font-size:14px">
      <tr><td style="padding:8px 0;color:#a1a1aa;width:160px">Reference ID</td><td style="padding:8px 0;color:#fff">${escapeHtml(data.referenceId)}</td></tr>
      <tr><td style="padding:8px 0;color:#a1a1aa">Name</td><td style="padding:8px 0;color:#fff">${escapeHtml(data.name)}</td></tr>
      <tr><td style="padding:8px 0;color:#a1a1aa">Work Email</td><td style="padding:8px 0;color:#ff9a4d">${escapeHtml(data.email)}</td></tr>
      <tr><td style="padding:8px 0;color:#a1a1aa">Phone</td><td style="padding:8px 0;color:#fff">${escapeHtml(data.phone || "Not provided")}</td></tr>
      <tr><td style="padding:8px 0;color:#a1a1aa">Company</td><td style="padding:8px 0;color:#fff">${escapeHtml(data.company || "Not provided")}</td></tr>
      <tr><td style="padding:8px 0;color:#a1a1aa">Budget Range</td><td style="padding:8px 0;color:#fff">${escapeHtml(data.budgetRange)}</td></tr>
      <tr><td style="padding:8px 0;color:#a1a1aa">Engagement Model</td><td style="padding:8px 0;color:#fff">${escapeHtml(data.engagementModel)}</td></tr>
    </table>
    <div style="margin-top:20px;padding:16px;background:#121216;border:1px solid #27272a;border-radius:8px">
      <p style="font-family:monospace;color:#a1a1aa;font-size:11px;text-transform:uppercase;margin:0 0 8px">Project Description</p>
      <p style="margin:0;white-space:pre-wrap;line-height:1.55;color:#e4e4e7">${escapeHtml(data.description)}</p>
    </div>
  </div>`;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          error:
            "Too many submissions. Please try again in a few minutes or message us on WhatsApp.",
        },
        { status: 429 },
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the highlighted fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    // Silent spam drop if honeypot was filled
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true, referenceId: "VC-SPAM" });
    }

    const referenceId = `VC-${crypto.randomUUID().slice(0, 8)}-${Date.now().toString(36).toUpperCase()}`;
    const toEmail = process.env.CONTACT_TO_EMAIL || SITE.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || `noreply@vortexcubes.com`;
    const html = buildEmailHtml({ ...parsed.data, referenceId });

    const sql = db();
    sql
      .prepare("INSERT INTO leads(id,details) VALUES(?,?)")
      .run(referenceId, JSON.stringify(parsed.data));
    let deliveryMode = "Unconfigured";
    try {
      // Option A: Resend API
      if (process.env.RESEND_API_KEY) {
        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          signal: AbortSignal.timeout(8000),
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [toEmail],
            reply_to: parsed.data.email,
            subject: `[${referenceId}] New Inquiry — ${parsed.data.projectType} (${parsed.data.name})`,
            html,
          }),
        });
        if (!resendRes.ok) throw new Error("Delivery failed");
        deliveryMode = "resend";
      }
      // Option B: Custom SMTP via Nodemailer
      else if (
        process.env.SMTP_HOST &&
        process.env.SMTP_USER &&
        process.env.SMTP_PASS
      ) {
        const transporter = nodemailer.createTransport({
          connectionTimeout: 8000,
          socketTimeout: 10000,
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: process.env.SMTP_SECURE === "true",
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });
        await transporter.sendMail({
          from: fromEmail,
          to: toEmail,
          replyTo: parsed.data.email,
          subject: `[${referenceId}] New Inquiry — ${parsed.data.projectType} (${parsed.data.name})`,
          html,
        });
        deliveryMode = "smtp";
      }
    } catch {
      deliveryMode = "Failed";
    }
    sql
      .prepare("UPDATE leads SET delivery=? WHERE id=?")
      .run(deliveryMode, referenceId);

    return NextResponse.json({
      ok: true,
      referenceId,
      message:
        "Thank you! Your inquiry has been received. Our team will respond with clear next steps shortly.",
    });
  } catch {
    return NextResponse.json(
      {
        error: "Could not save your inquiry. Please try again or use WhatsApp.",
      },
      { status: 503 },
    );
  }
}
