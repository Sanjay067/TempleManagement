let nodemailer = null;
try {
  nodemailer = require('nodemailer');
} catch {
  nodemailer = null;
}

const DEFAULT_FROM = 'Sree Bathira Kaali Amman Kovil <noreply@bathirakaali.org>';
const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';

function getSmtpConfig() {
  return {
    host: process.env.SMTP_HOST || '',
    port: parseInt(process.env.SMTP_PORT, 10) || 587,
    secure: process.env.SMTP_SECURE === 'true' || parseInt(process.env.SMTP_PORT, 10) === 465,
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.SMTP_FROM || DEFAULT_FROM
  };
}

function parseSender(fromHeader, fallbackEmail) {
  const raw = String(fromHeader || '').trim();
  const angleMatch = raw.match(/^(.*?)<([^<>]+)>$/);
  if (angleMatch) {
    return {
      name: angleMatch[1].replace(/^"|"$/g, '').trim() || 'Sree Bathira Kaali Amman Kovil',
      email: angleMatch[2].trim()
    };
  }
  return {
    name: process.env.BREVO_SENDER_NAME || 'Sree Bathira Kaali Amman Kovil',
    email: raw.includes('@') ? raw : (fallbackEmail || '')
  };
}

function isBrevoConfigured() {
  const senderEmail =
    process.env.BREVO_SENDER_EMAIL ||
    parseSender(process.env.SMTP_FROM, process.env.SMTP_USER).email;
  return Boolean(process.env.BREVO_API_KEY && senderEmail);
}

function isSmtpConfigured() {
  const cfg = getSmtpConfig();
  return Boolean(nodemailer && cfg.host && cfg.user && cfg.pass);
}

let cachedTransporter = null;
function getTransporter() {
  if (!isSmtpConfigured()) return null;
  if (cachedTransporter) return cachedTransporter;

  const cfg = getSmtpConfig();
  cachedTransporter = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    auth: {
      user: cfg.user,
      pass: cfg.pass
    }
  });
  return cachedTransporter;
}

async function sendViaBrevo({ to, subject, text, html }) {
  const parsed = parseSender(process.env.SMTP_FROM, process.env.SMTP_USER);
  const sender = {
    name: process.env.BREVO_SENDER_NAME || parsed.name,
    email: process.env.BREVO_SENDER_EMAIL || parsed.email
  };

  const payload = {
    sender,
    to: [{ email: to }],
    subject,
    ...(html ? { htmlContent: html } : {}),
    ...(text ? { textContent: text } : {})
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  let response;
  try {
    response = await fetch(BREVO_API_URL, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': process.env.BREVO_API_KEY
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeoutId);
  }

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body?.message || `Brevo email API failed with status ${response.status}`);
  }

  return { success: true, provider: 'brevo', messageId: body?.messageId || null };
}

/**
 * Dispatch an email via Brevo HTTPS API (for Render/free cloud hosts), configured SMTP,
 * or gracefully log to console in dev/test.
 */
async function sendMail({ to, subject, text, html, consoleDetails = [] }) {
  if (process.env.NODE_ENV !== 'test') {
    if (isBrevoConfigured()) {
      return sendViaBrevo({ to, subject, text, html });
    }

    const transporter = getTransporter();
    if (transporter) {
      const cfg = getSmtpConfig();
      const info = await transporter.sendMail({
        from: cfg.from,
        to,
        subject,
        text,
        html: html || undefined
      });
      return { success: true, provider: 'smtp', messageId: info.messageId };
    }
  }

  console.log('\n======================================================');
  console.log(`[EMAIL DISPATCH] To: ${to}`);
  console.log(`Subject: ${subject}`);
  for (const line of consoleDetails) {
    console.log(line);
  }
  if (consoleDetails.length === 0 && text) {
    console.log(text);
  }
  console.log('======================================================\n');

  return { success: true, provider: 'console' };
}

module.exports = {
  isBrevoConfigured,
  isSmtpConfigured,
  sendMail
};
