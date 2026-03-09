import { NextRequest, NextResponse } from 'next/server';

const MAX_MESSAGE_LENGTH = 2000;
const HONEYPOT_FIELD = 'website'; // Leave empty — bots fill this

interface ContactBody {
  name?: string;
  email?: string;
  message?: string;
  subject?: string;
  [HONEYPOT_FIELD]?: string;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  let body: ContactBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  // Honeypot check
  if (body[HONEYPOT_FIELD]) {
    return NextResponse.json({ success: true }); // Silently succeed for bots
  }

  const { name, email, message, subject = 'Portfolio Inquiry' } = body;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return NextResponse.json({ error: 'Name is required (min 2 characters)' }, { status: 400 });
  }
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: 'A valid email address is required' }, { status: 400 });
  }
  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    return NextResponse.json({ error: 'Message is required (min 10 characters)' }, { status: 400 });
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json({ error: `Message must be under ${MAX_MESSAGE_LENGTH} characters` }, { status: 400 });
  }

  // Log (in production, persist to DB)
  console.log('[contact]', { name: name.trim(), email, subject, messageLen: message.length });

  // Send email if configured
  const smtpHost = process.env.SMTP_HOST;
  const contactEmail = process.env.CONTACT_EMAIL;
  if (smtpHost && contactEmail) {
    try {
      const nodemailer = await import('nodemailer');
      const transporter = nodemailer.default.createTransport({
        host: smtpHost,
        port: parseInt(process.env.SMTP_PORT ?? '587', 10),
        secure: false,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
        to: contactEmail,
        replyTo: email,
        subject: `[Portfolio] ${subject} from ${name.trim()}`,
        text: `Name: ${name.trim()}\nEmail: ${email}\n\n${message}`,
        html: `<p><strong>From:</strong> ${name.trim()} (${email})</p><p><strong>Subject:</strong> ${subject}</p><hr/><p>${message.replace(/\n/g, '<br/>')}</p>`,
      });
    } catch (e) {
      console.error('[contact] email send failed:', e);
      // Don't fail the request — email is best-effort
    }
  }

  // Slack webhook (optional)
  const slackUrl = process.env.SLACK_WEBHOOK_URL;
  if (slackUrl) {
    try {
      await fetch(slackUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `📨 *New Portfolio Message*\n*From:* ${name.trim()} (${email})\n*Subject:* ${subject}\n*Message:* ${message.slice(0, 300)}${message.length > 300 ? '…' : ''}`,
        }),
      });
    } catch (e) {
      console.error('[contact] slack notify failed:', e);
    }
  }

  return NextResponse.json({ success: true, message: 'Message received! I\'ll get back to you within 24 hours.' });
}
