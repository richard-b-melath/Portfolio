import nodemailer from 'nodemailer';

export interface EmailPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface SmtpConfig {
  host?: string;
  port?: number | string;
  secure?: boolean | string;
  user?: string;
  pass?: string;
  to?: string;
}

export interface SendResult {
  success: boolean;
  error?: string;
  /** 'invalid' = the visitor can correct it, 'config' = the server is not set up */
  reason?: 'invalid' | 'config';
}

const LIMITS = { name: 100, email: 254, subject: 200, message: 5000 };
const EMAIL_PATTERN = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/;

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const asText = (value: unknown) => (typeof value === 'string' ? value.trim() : '');
const asSingleLine = (value: unknown) => asText(value).replace(/\s+/g, ' ');

/** HTTP status for a send result, shared by the Vercel function and the dev server. */
export const statusForResult = (result: SendResult) =>
  result.success ? 200 : result.reason === 'invalid' ? 400 : 500;

export async function sendPortfolioEmail(
  payload: EmailPayload,
  config: SmtpConfig
): Promise<SendResult> {
  const name = asSingleLine(payload?.name);
  const email = asText(payload?.email);
  const subject = asSingleLine(payload?.subject);
  const message = asText(payload?.message);

  if (!name || !email || !message) {
    return {
      success: false,
      reason: 'invalid',
      error: 'Missing required fields: name, email, and message are mandatory.',
    };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return { success: false, reason: 'invalid', error: 'Please enter a valid email address.' };
  }

  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    subject.length > LIMITS.subject ||
    message.length > LIMITS.message
  ) {
    return {
      success: false,
      reason: 'invalid',
      error: `Message is too long (maximum ${LIMITS.message} characters).`,
    };
  }

  const host = config.host || 'smtp.gmail.com';
  const port = Number(config.port) || 465;
  const isSecure = config.secure !== false && config.secure !== 'false';
  const user = config.user || 'richardbmelath@gmail.com';
  // Strip spaces in case Google App Password is formatted as "xxxx xxxx xxxx xxxx"
  const pass = (config.pass || '').replace(/\s+/g, '');
  const to = config.to || user;

  if (!pass) {
    console.error(
      'SMTP_PASS is not configured. Generate a Google App Password at https://myaccount.google.com/apppasswords and set it in the environment.'
    );
    return { success: false, reason: 'config', error: 'Email service is not configured.' };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: isSecure,
    auth: {
      user,
      pass,
    },
  });

  const formattedDate = new Date().toLocaleString('en-US', {
    timeZone: 'Europe/Berlin',
    dateStyle: 'full',
    timeStyle: 'long',
  });

  const emailSubject = `[Portfolio] ${subject || 'New message'} from ${name}`;

  // Everything below comes from a visitor, so escape it before it enters the HTML
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const mailtoAddress = encodeURIComponent(email);

  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 20px 6px 0;color:#6b6872;vertical-align:top">${label}</td><td style="padding:6px 0;color:#17171c">${value}</td></tr>`;

  const htmlContent = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>New message from ${safeName}</title></head>
<body style="margin:0;padding:24px;background:#f1f1f4;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6;color:#17171c">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden">
    <div style="padding:22px 28px;background:#2958e0;color:#ffffff;font-size:20px;font-weight:700">New message from ${safeName}</div>
    <div style="padding:24px 28px 28px">
      <div style="white-space:pre-wrap">${escapeHtml(message)}</div>
      <table style="margin-top:24px;border-collapse:collapse;font-size:14px">
        ${row('Email', `<a href="mailto:${mailtoAddress}" style="color:#2958e0">${safeEmail}</a>`)}
        ${row('Subject', escapeHtml(subject || 'None given'))}
        ${row('Sent', formattedDate)}
      </table>
      <p style="margin:24px 0 0;font-size:14px;color:#6b6872">Reply to this email to answer ${safeName} directly.</p>
    </div>
  </div>
</body>
</html>`;

  await transporter.sendMail({
    from: { name, address: user },
    replyTo: { name, address: email },
    to,
    subject: emailSubject,
    text: `New portfolio message\n\nFrom: ${name} (${email})\nSubject: ${subject || 'None given'}\nTime: ${formattedDate}\n\nMessage:\n${message}`,
    html: htmlContent,
  });

  return { success: true };
}
