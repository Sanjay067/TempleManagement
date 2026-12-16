let nodemailer = null;
try {
  nodemailer = require('nodemailer');
} catch {
  nodemailer = null;
}

const DEFAULT_FROM = 'Sree Bathira Kaali Amman Kovil <noreply@bathirakaali.org>';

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
    auth: {
      user: cfg.user,
      pass: cfg.pass
    }
  });
  return cachedTransporter;
}

/**
 * Dispatch an email via configured SMTP provider, or gracefully log to console in dev/test.
 */
async function sendMail({ to, subject, text, html, consoleDetails = [] }) {
  const transporter = getTransporter();

  if (process.env.NODE_ENV !== 'test' && transporter) {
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
  isSmtpConfigured,
  sendMail
};
