const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { EMAIL_VERIFICATION_EXPIRY_MS, PASSWORD_RESET_EXPIRY_MS } = require('../constants');
const { generateSecureToken } = require('../utils/tokenGenerator');
const { verifyGoogleIdToken } = require('../utils/googleOAuth');
const emailService = require('../utils/email.service');

let database;
try {
  database = require('@temple/database');
} catch {
  database = require('../../../../packages/database');
}
const { Member } = database;

let shared;
try {
  shared = require('@temple/shared');
} catch {
  shared = require('../../../../packages/shared');
}
const { formatAddress, parseAddressParts } = shared;

class AuthService {
  buildMemberAuthPayload(member) {
    const token = jwt.sign(
      {
        memberId: member._id,
        email: member.email,
        role: 'MEMBER'
      },
      env.MEMBER_JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN }
    );

    const parsedAddr = parseAddressParts(member.address);
    const building = (member.building || parsedAddr.building || '').trim();
    const district = (member.district || parsedAddr.district || '').trim();
    const pinCode = (member.pinCode || parsedAddr.pinCode || '').trim();

    return {
      token,
      member: {
        id: member._id,
        name: member.name,
        email: member.email,
        mobileNumber: member.mobileNumber,
        building,
        district,
        pinCode,
        address: member.address || formatAddress({ building, district, pinCode }),
        profilePhotoUrl: member.profilePhotoUrl,
        hasRedBorder: Boolean(member.hasRedBorder),
        fakePaymentCount: member.fakePaymentCount || 0
      }
    };
  }

  /**
   * Register a new member
   */
  async register(data) {
    const email = data.email.toLowerCase().trim();
    const mobileNumber = data.mobileNumber.trim();

    // Check uniqueness among active accounts
    const existing = await Member.findOne({
      $or: [{ email }, { mobileNumber }],
      isActive: true
    });

    if (existing) {
      const err = new Error(
        existing.email === email
          ? 'An active account with this email address already exists.'
          : 'An active account with this mobile number already exists.'
      );
      err.status = 409;
      throw err;
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(data.password, salt);

    // Generate single-use verification token
    const verificationToken = generateSecureToken(32);
    const verificationExpires = new Date(Date.now() + EMAIL_VERIFICATION_EXPIRY_MS);

    const building = String(data.building || '').trim();
    const district = String(data.district || '').trim();
    const pinCode = String(data.pinCode || '').trim();

    const member = new Member({
      name: data.name.trim(),
      email,
      mobileNumber,
      building,
      district,
      pinCode,
      address: formatAddress({ building, district, pinCode }),
      profilePhotoUrl: data.profilePhotoUrl || null,
      passwordHash,
      isEmailVerified: false,
      emailVerificationToken: verificationToken,
      emailVerificationExpires: verificationExpires,
      isActive: true,
      hasRedBorder: false,
      fakePaymentCount: 0
    });

    await member.save();

    // Dispatch verification email
    await emailService.sendVerificationEmail(member.email, member.name, verificationToken);

    return {
      message: 'Registration successful. Please check your email to verify your account.',
      email: member.email
    };
  }

  /**
   * Verify member email with token
   */
  async verifyEmail(token) {
    if (!token) {
      const err = new Error('Verification token is required.');
      err.status = 400;
      throw err;
    }

    const member = await Member.findOne({
      emailVerificationToken: token,
      emailVerificationExpires: { $gt: new Date() },
      isActive: true
    });

    if (!member) {
      const err = new Error('Invalid or expired verification token.');
      err.status = 400;
      throw err;
    }

    member.isEmailVerified = true;
    member.emailVerificationToken = null;
    member.emailVerificationExpires = null;
    await member.save({ validateModifiedOnly: true });

    return {
      message: 'Email verified successfully. You can now log in to your account.'
    };
  }

  /**
   * Member Login
   */
  async login(email, password) {
    if (!email || !password) {
      const err = new Error('Email and password are required.');
      err.status = 400;
      throw err;
    }

    const member = await Member.findOne({
      email: email.toLowerCase().trim(),
      isActive: true
    });

    if (!member) {
      const err = new Error('Invalid email or password.');
      err.status = 401;
      throw err;
    }

    if (!member.passwordHash) {
      const err = new Error('This account uses Google Sign-In. Please continue with Google or reset your password.');
      err.status = 400;
      throw err;
    }

    const isMatch = await bcrypt.compare(password, member.passwordHash);
    if (!isMatch) {
      const err = new Error('Invalid email or password.');
      err.status = 401;
      throw err;
    }

    if (!member.isEmailVerified) {
      const err = new Error('Please verify your email address before logging in.');
      err.status = 403;
      throw err;
    }

    return this.buildMemberAuthPayload(member);
  }

  /**
   * Authenticate with Google Sign-In ID token.
   * Existing active members are signed in immediately; first-time users receive NEEDS_PROFILE.
   */
  async googleLogin(idToken) {
    const googleProfile = await verifyGoogleIdToken(idToken);

    const member = await Member.findOne({
      email: googleProfile.email,
      isActive: true
    });

    if (!member) {
      return {
        status: 'NEEDS_PROFILE',
        profile: {
          email: googleProfile.email,
          name: googleProfile.name,
          picture: googleProfile.picture
        }
      };
    }

    let needsSave = false;
    if (!member.googleId) {
      member.googleId = googleProfile.googleId;
      needsSave = true;
    }
    if (!member.isEmailVerified) {
      member.isEmailVerified = true;
      member.emailVerificationToken = null;
      member.emailVerificationExpires = null;
      needsSave = true;
    }
    if (!member.profilePhotoUrl && googleProfile.picture) {
      member.profilePhotoUrl = googleProfile.picture;
      needsSave = true;
    }
    if (needsSave) {
      await member.save({ validateModifiedOnly: true });
    }

    return {
      status: 'AUTHENTICATED',
      ...this.buildMemberAuthPayload(member)
    };
  }

  /**
   * Complete first-time Google Sign-In onboarding with required mobile number and address.
   */
  async completeGoogleOnboarding(data) {
    const googleProfile = await verifyGoogleIdToken(data.idToken);
    const mobileNumber = String(data.mobileNumber).trim();

    const existingEmail = await Member.findOne({
      email: googleProfile.email,
      isActive: true
    });

    if (existingEmail) {
      if (!existingEmail.googleId) {
        existingEmail.googleId = googleProfile.googleId;
        existingEmail.isEmailVerified = true;
        await existingEmail.save({ validateModifiedOnly: true });
      }
      return {
        status: 'AUTHENTICATED',
        ...this.buildMemberAuthPayload(existingEmail)
      };
    }

    const existingMobile = await Member.findOne({
      mobileNumber,
      isActive: true
    });
    if (existingMobile) {
      const err = new Error('An active account with this mobile number already exists.');
      err.status = 409;
      throw err;
    }

    const building = String(data.building || '').trim();
    const district = String(data.district || '').trim();
    const pinCode = String(data.pinCode || '').trim();

    const member = new Member({
      name: String(data.name || googleProfile.name).trim(),
      email: googleProfile.email,
      mobileNumber,
      building,
      district,
      pinCode,
      address: formatAddress({ building, district, pinCode }),
      profilePhotoUrl: googleProfile.picture || null,
      passwordHash: null,
      googleId: googleProfile.googleId,
      authProvider: 'GOOGLE',
      isEmailVerified: true,
      isActive: true,
      hasRedBorder: false,
      fakePaymentCount: 0
    });

    await member.save();

    return {
      status: 'AUTHENTICATED',
      ...this.buildMemberAuthPayload(member)
    };
  }

  /**
   * Request password reset token
   */
  async forgotPassword(email) {
    if (!email) {
      const err = new Error('Email address is required.');
      err.status = 400;
      throw err;
    }

    const member = await Member.findOne({
      email: email.toLowerCase().trim(),
      isActive: true
    });

    // Invariant: Do not expose if member exists or not
    if (member) {
      const resetToken = generateSecureToken(32);
      member.passwordResetToken = resetToken;
      member.passwordResetExpires = new Date(Date.now() + PASSWORD_RESET_EXPIRY_MS);
      await member.save({ validateModifiedOnly: true });

      await emailService.sendPasswordResetEmail(member.email, member.name, resetToken);
    }

    return {
      message: 'If an active account exists with that email, a password reset link has been dispatched.'
    };
  }

  /**
   * Reset password using token
   */
  async resetPassword(token, newPassword) {
    if (!token || !newPassword) {
      const err = new Error('Reset token and new password are required.');
      err.status = 400;
      throw err;
    }

    if (newPassword.length < 8) {
      const err = new Error('Password must be at least 8 characters long.');
      err.status = 400;
      throw err;
    }

    const member = await Member.findOne({
      passwordResetToken: token,
      passwordResetExpires: { $gt: new Date() },
      isActive: true
    });

    if (!member) {
      const err = new Error('Invalid or expired password reset token.');
      err.status = 400;
      throw err;
    }

    const salt = await bcrypt.genSalt(10);
    member.passwordHash = await bcrypt.hash(newPassword, salt);
    member.passwordResetToken = null;
    member.passwordResetExpires = null;
    await member.save({ validateModifiedOnly: true });

    return {
      message: 'Password reset successful. You may now log in with your new credentials.'
    };
  }
}

module.exports = new AuthService();
