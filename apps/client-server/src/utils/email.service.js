const env = require('../config/env');
const { TEMPLE_NAME } = require('../constants');

class EmailService {
  /**
   * Send Email Verification Link
   * @param {string} toEmail 
   * @param {string} memberName 
   * @param {string} verificationToken 
   */
  async sendVerificationEmail(toEmail, memberName, verificationToken) {
    const verificationUrl = `${env.CLIENT_URL}/verify-email?token=${verificationToken}`;
    
    // In dev / default environment: print formatted email notification
    console.log(`\n======================================================`);
    console.log(`[EMAIL DISPATCH] To: ${toEmail} (${memberName})`);
    console.log(`Subject: Verify your ${TEMPLE_NAME} Member Account`);
    console.log(`Verification URL: ${verificationUrl}`);
    console.log(`Verification Token: ${verificationToken}`);
    console.log(`======================================================\n`);
    
    return { success: true, verificationUrl };
  }

  /**
   * Send Password Reset Link
   * @param {string} toEmail 
   * @param {string} memberName 
   * @param {string} resetToken 
   */
  async sendPasswordResetEmail(toEmail, memberName, resetToken) {
    const resetUrl = `${env.CLIENT_URL}/reset-password?token=${resetToken}`;
    
    console.log(`\n======================================================`);
    console.log(`[EMAIL DISPATCH] To: ${toEmail} (${memberName})`);
    console.log(`Subject: Password Reset Request for ${TEMPLE_NAME}`);
    console.log(`Reset URL: ${resetUrl}`);
    console.log(`Reset Token: ${resetToken}`);
    console.log(`======================================================\n`);
    
    return { success: true, resetUrl };
  }
}

module.exports = new EmailService();
