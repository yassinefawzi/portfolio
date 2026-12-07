import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { siteConfig } from "@/data/site";

type ContactPayload = {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function sendWithSmtp({
  name,
  email,
  projectType,
  message,
  subject,
  text,
}: {
  name: string;
  email: string;
  projectType: string;
  message: string;
  subject: string;
  text: string;
}) {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim().replaceAll(" ", "");

  if (!user || !pass) {
    return { ok: false as const, reason: "missing_smtp" };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || user,
    to: process.env.CONTACT_TO || siteConfig.email,
    replyTo: email,
    subject,
    text,
    html: `
      <div style="font-family: sans-serif; line-height: 1.5; color: #111;">
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Project type:</strong> ${escapeHtml(projectType)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      </div>
    `,
  });

  return { ok: true as const };
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const projectType = payload.projectType?.trim() ?? "";
  const message = payload.message?.trim() ?? "";

  if (!name || !email || !projectType || !message) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please provide a valid email." }, { status: 400 });
  }

  if (message.length < 20) {
    return NextResponse.json(
      { error: "Message must be at least 20 characters." },
      { status: 400 },
    );
  }

  const subject = `Portfolio enquiry — ${projectType}`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Project type: ${projectType}`,
    "",
    message,
  ].join("\n");

  try {
    const smtpResult = await sendWithSmtp({
      name,
      email,
      projectType,
      message,
      subject,
      text,
    });

    if (smtpResult.ok) {
      return NextResponse.json({ ok: true });
    }

    if (process.env.RESEND_API_KEY) {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
          to: [process.env.CONTACT_TO || siteConfig.email],
          reply_to: email,
          subject,
          text,
        }),
      });

      if (!resendResponse.ok) {
        const details = await resendResponse.text();
        console.error("Resend error:", details);
        return NextResponse.json(
          { error: "Could not send the message. Please try again." },
          { status: 502 },
        );
      }

      return NextResponse.json({ ok: true });
    }

    console.error("No SMTP credentials configured.");
    return NextResponse.json(
      { error: "Email is not configured on the server yet." },
      { status: 503 },
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Could not send the message. Please try again." },
      { status: 500 },
    );
  }
}
