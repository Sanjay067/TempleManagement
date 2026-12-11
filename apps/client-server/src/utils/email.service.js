const env = require('../config/env');
const { TEMPLE_NAME } = require('../constants');

let shared;
try {
  shared = require('@temple/shared');
} catch {
  shared = require('../../../../packages/shared');
}
const { EmailTransport } = shared;

class EmailService {
  /**
   * Send Email Verification Link
   */
  async sendVerificationEmail(toEmail, memberName, verificationToken) {
    const verificationUrl = `${env.CLIENT_URL}/verify-email?token=${verificationToken}`;
    const subject = `Verify your ${TEMPLE_NAME} Member Account`;
    const text = `Vanakkam ${memberName},\n\nPlease verify your email address for ${TEMPLE_NAME} by visiting:\n${verificationUrl}\n\nThis link expires in 24 hours.`;
    const html = `
      <div style="font-family: sans-serif; line-height: 1.6; color: #2b2118;">
        <h2 style="color: #8b1e1e;">${TEMPLE_NAME}</h2>
        <p>Vanakkam <strong>${memberName}</strong>,</p>
        <p>Please verify your member portal email address by clicking below:</p>
        <p><a href="${verificationUrl}" style="background:#d96b27;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:bold;">Verify Email Account</a></p>
        <p style="font-size:12px;color:#6b5b4d;">If the button doesn't work, open: ${verificationUrl}</p>
      </div>
    `;

    await EmailTransport.sendMail({
      to: toEmail,
      subject,
      text,
      html,
      consoleDetails: [
        `Recipient Name: ${memberName}`,
        `Verification URL: ${verificationUrl}`,
        `Verification Token: ${verificationToken}`
      ]
    });

    return { success: true, verificationUrl };
  }

  /**
   * Send Password Reset Link
   */
  async sendPasswordResetEmail(toEmail, memberName, resetToken) {
    const resetUrl = `${env.CLIENT_URL}/reset-password?token=${resetToken}`;
    const subject = `Password Reset Request for ${TEMPLE_NAME}`;
    const text = `Vanakkam ${memberName},\n\nReset your password for ${TEMPLE_NAME} by visiting:\n${resetUrl}\n\nThis link expires in 1 hour.`;
    const html = `
      <div style="font-family: sans-serif; line-height: 1.6; color: #2b2118;">
        <h2 style="color: #8b1e1e;">${TEMPLE_NAME}</h2>
        <p>Vanakkam <strong>${memberName}</strong>,</p>
        <p>We received a request to reset your member account password:</p>
        <p><a href="${resetUrl}" style="background:#d96b27;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:bold;">Reset Password</a></p>
        <p style="font-size:12px;color:#6b5b4d;">This link expires in 1 hour. Ignore this email if you did not request a reset.</p>
      </div>
    `;

    await EmailTransport.sendMail({
      to: toEmail,
      subject,
      text,
      html,
      consoleDetails: [
        `Recipient Name: ${memberName}`,
        `Reset URL: ${resetUrl}`,
        `Reset Token: ${resetToken}`
      ]
    });

    return { success: true, resetUrl };
  }
}

module.exports = new EmailService();
