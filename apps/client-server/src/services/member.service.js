let database;
try {
  database = require('@temple/database');
} catch {
  database = require('../../../../packages/database');
}
const { Member } = database;

class MemberService {
  /**
   * Retrieve Member Profile
   */
  async getProfile(memberId) {
    const member = await Member.findById(memberId);
    if (!member || !member.isActive) {
      const err = new Error('Member account not found or has been deactivated.');
      err.status = 404;
      throw err;
    }

    return {
      id: member._id,
      name: member.name,
      email: member.email,
      mobileNumber: member.mobileNumber,
      address: member.address,
      profilePhotoUrl: member.profilePhotoUrl,
      hasRedBorder: Boolean(member.hasRedBorder),
      fakePaymentCount: member.fakePaymentCount || 0,
      createdAt: member.createdAt
    };
  }

  /**
   * Update Member Profile
   * Allowed fields: name, mobileNumber, address, profilePhotoUrl.
   * Note: email is strictly immutable per SRS 1.3.
   */
  async updateProfile(memberId, updates) {
    const member = await Member.findById(memberId);
    if (!member || !member.isActive) {
      const err = new Error('Member account not found.');
      err.status = 404;
      throw err;
    }

    // Check mobile uniqueness if updating mobile number
    if (updates.mobileNumber && updates.mobileNumber !== member.mobileNumber) {
      const existing = await Member.findOne({
        mobileNumber: updates.mobileNumber.trim(),
        _id: { $ne: memberId },
        isActive: true
      });

      if (existing) {
        const err = new Error('An active account with this mobile number already exists.');
        err.status = 409;
        throw err;
      }
      member.mobileNumber = updates.mobileNumber.trim();
    }

    if (updates.name) member.name = updates.name.trim();
    if (updates.address) member.address = updates.address.trim();
    if (updates.profilePhotoUrl !== undefined) member.profilePhotoUrl = updates.profilePhotoUrl;

    await member.save();

    return {
      id: member._id,
      name: member.name,
      email: member.email,
      mobileNumber: member.mobileNumber,
      address: member.address,
      profilePhotoUrl: member.profilePhotoUrl,
      hasRedBorder: Boolean(member.hasRedBorder),
      fakePaymentCount: member.fakePaymentCount || 0
    };
  }

  /**
   * Soft-Delete Member Account
   * Invariant: Sets isActive = false. All contribution records remain intact permanently.
   */
  async deleteAccount(memberId) {
    const member = await Member.findById(memberId);
    if (!member || !member.isActive) {
      const err = new Error('Member account not found or already deactivated.');
      err.status = 404;
      throw err;
    }

    member.isActive = false;
    await member.save();

    return {
      message: 'Account deleted successfully. Historical contributions remain preserved for audit compliance.'
    };
  }
}

module.exports = new MemberService();
