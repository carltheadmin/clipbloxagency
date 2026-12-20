import "server-only";
import nodemailer from "nodemailer";
import { BUSINESS_EMAIL, SITE_NAME } from "@/lib/constants";
import { getSiteUrl } from "@/lib/utils";

export type EmailResult = { sent: boolean; reason?: string };

function isSmtpConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function getTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE
      ? process.env.SMTP_SECURE === "true"
      : Number(process.env.SMTP_PORT || 465) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

function shell(title: string, inner: string, footerNote?: string): string {
  const siteUrl = getSiteUrl();
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#141414;border:1px solid #242426;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="padding:28px 32px;border-bottom:1px solid #242426;">
              <img src="${siteUrl}/brand/logo.png" width="44" height="44" alt="${SITE_NAME}" style="border-radius:10px;display:inline-block;vertical-align:middle;" />
              <span style="display:inline-block;vertical-align:middle;margin-left:12px;font-size:20px;font-weight:700;color:#ffffff;letter-spacing:-0.02em;">${SITE_NAME}</span>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <h1 style="margin:0 0 16px;font-size:22px;line-height:1.25;color:#ffffff;">${title}</h1>
              <div style="font-size:15px;line-height:1.7;color:#a1a1aa;">${inner}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px 28px;border-top:1px solid #242426;">
              <p style="margin:0;font-size:12px;line-height:1.7;color:#71717a;">
                ${footerNote ?? `${SITE_NAME} — Creator-Led Marketing & Short-Form Content Distribution.`}
                <br />Questions? Email <a href="mailto:${BUSINESS_EMAIL}" style="color:#d71920;text-decoration:none;">${BUSINESS_EMAIL}</a>
                <br />${siteUrl}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function button(href: string, label: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;"><tr><td style="background:#d71920;border-radius:10px;">
    <a href="${href}" style="display:inline-block;padding:13px 26px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;">${label}</a>
  </td></tr></table>`;
}

async function send(to: string, subject: string, html: string, replyTo?: string): Promise<EmailResult> {
  if (!isSmtpConfigured()) {
    console.warn(`[email] SMTP not configured — email to ${to} NOT sent: "${subject}"`);
    return { sent: false, reason: "SMTP is not configured yet." };
  }
  try {
    const info = await getTransport().sendMail({
      from: `"${SITE_NAME}" <${process.env.SMTP_FROM || BUSINESS_EMAIL}>`,
      to,
      replyTo: replyTo || BUSINESS_EMAIL,
      subject,
      html,
    });
    console.log(`[email] sent to ${to}: ${info.messageId}`);
    return { sent: true };
  } catch (error) {
    console.error(`[email] FAILED to ${to}:`, error);
    return { sent: false, reason: "The email could not be delivered." };
  }
}

export async function sendInquiryConfirmation(params: {
  to: string;
  name: string;
  inquiryId: string;
  service: string;
}): Promise<EmailResult> {
  const siteUrl = getSiteUrl();
  const html = shell(
    "We received your inquiry",
    `<p>Hi ${params.name},</p>
     <p>Thank you for reaching out to <strong style="color:#ffffff;">${SITE_NAME}</strong>. Your business inquiry has been received and assigned the reference:</p>
     <p style="font-size:18px;font-weight:700;color:#d71920;margin:16px 0;">${params.inquiryId}</p>
     <p>Requested service: <strong style="color:#ffffff;">${params.service}</strong></p>
     <p>Our team will review your requirements and get back to you shortly to discuss scope, budget, and next steps.</p>
     ${button(`${siteUrl}/portfolio`, "Explore Our Work")}`
  );
  return send(params.to, `${SITE_NAME} — Inquiry received (${params.inquiryId})`, html);
}

export async function sendInquiryAdminNotification(params: {
  inquiryId: string;
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
}): Promise<EmailResult> {
  const siteUrl = getSiteUrl();
  const html = shell(
    `New business inquiry ${params.inquiryId}`,
    `<p>A new business inquiry was submitted on ${SITE_NAME}.</p>
     <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:16px 0;border-collapse:collapse;">
       <tr><td style="padding:8px 0;color:#71717a;width:130px;">Reference</td><td style="padding:8px 0;color:#ffffff;">${params.inquiryId}</td></tr>
       <tr><td style="padding:8px 0;color:#71717a;">Name</td><td style="padding:8px 0;color:#ffffff;">${params.name}</td></tr>
       <tr><td style="padding:8px 0;color:#71717a;">Email</td><td style="padding:8px 0;color:#ffffff;">${params.email}</td></tr>
       <tr><td style="padding:8px 0;color:#71717a;">Company</td><td style="padding:8px 0;color:#ffffff;">${params.company}</td></tr>
       <tr><td style="padding:8px 0;color:#71717a;">Service</td><td style="padding:8px 0;color:#ffffff;">${params.service}</td></tr>
       <tr><td style="padding:8px 0;color:#71717a;">Budget</td><td style="padding:8px 0;color:#ffffff;">${params.budget}</td></tr>
     </table>
     ${button(`${siteUrl}/admin/inquiries`, "Open Admin Panel")}`
  );
  return send(process.env.INQUIRY_NOTIFY_EMAIL || BUSINESS_EMAIL, `New inquiry ${params.inquiryId} — ${params.company}`, html);
}
