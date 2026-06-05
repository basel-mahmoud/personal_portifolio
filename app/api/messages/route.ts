import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { z } from "zod";
import nodemailer from "nodemailer";
import {
  checkRateLimit,
  preflightResponse,
  sanitizeMultilineText,
  sanitizeText,
  withCors,
} from "@/lib/security";
import { logError, logInfo, logWarn } from "@/lib/logger";
import { recordErrorAlert } from "@/lib/alerts";

const messageSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  body: z.string().min(10, "Message must be at least 10 characters"),
});

const CONTACT_RECEIVER_EMAIL = "baselsemsam@gmail.com";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: NextRequest) {
  const limit = checkRateLimit(request, "messages");
  if (!limit.allowed) {
    const response = NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
    response.headers.set("Retry-After", "60");
    return withCors(request, response);
  }

  try {
    const json = await request.json();
    const result = messageSchema.safeParse(json);

    if (!result.success) {
      return withCors(
        request,
        NextResponse.json(
          { error: result.error.flatten().fieldErrors },
          { status: 400 }
        )
      );
    }

    const name = sanitizeText(result.data.name);
    const email = sanitizeText(result.data.email).toLowerCase();
    const body = sanitizeMultilineText(result.data.body);
    const sql = getDb();

    await sql`
      INSERT INTO messages (name, email, body)
      VALUES (${name}, ${email}, ${body})
    `;

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM ?? smtpUser;

    if (!smtpHost || !smtpPort || !smtpUser || !smtpPass || !smtpFrom) {
      logWarn("messages.smtp_not_configured", { hasSmtpHost: Boolean(smtpHost) });
      return withCors(
        request,
        NextResponse.json(
        {
          error:
            "Message saved, but email is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, and SMTP_FROM.",
        },
        { status: 500 }
        )
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(smtpPort),
      secure: Number(smtpPort) === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: smtpFrom,
      to: CONTACT_RECEIVER_EMAIL,
      replyTo: email,
      subject: `Portfolio Contact: ${name}`,
      text: `New message from your portfolio contact form.

Name: ${name}
Email: ${email}

Message:
${body}
`,
      html: `
        <h2>New portfolio contact message</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(body).replaceAll("\n", "<br />")}</p>
      `,
    });

    logInfo("messages.sent", { email });
    return withCors(request, NextResponse.json({ success: true }));
  } catch (error) {
    logError("messages.failed", error);
    await recordErrorAlert("messages", "contact form message delivery failed");
    return withCors(
      request,
      NextResponse.json({ error: "Failed to send message" }, { status: 500 })
    );
  }
}

export async function OPTIONS(request: NextRequest) {
  return preflightResponse(request);
}
