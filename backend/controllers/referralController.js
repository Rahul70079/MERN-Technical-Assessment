const User = require("../models/User");

const referralFields = "fullName email mobileNumber referralCode accountStatus createdAt referredBy";

const getDirectReferrals = async (req, res, next) => {
  try {
    const referrals = await User.find({ referredBy: req.user._id })
      .select(referralFields)
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: referrals.length,
      referrals,
    });
  } catch (error) {
    next(error);
  }
};

const buildReferralTree = async (userId, visitedUsers = new Set()) => {
  const key = userId.toString();

  if (visitedUsers.has(key)) {
    return [];
  }

  visitedUsers.add(key);

  const referrals = await User.find({ referredBy: userId })
    .select(referralFields)
    .sort({ createdAt: -1 })
    .lean();

  return Promise.all(
    referrals.map(async (referral) => ({
      ...referral,
      referrals: await buildReferralTree(referral._id, visitedUsers),
    }))
  );
};

const getReferralTree = async (req, res, next) => {
  try {
    const referrals = await buildReferralTree(req.user._id);

    res.status(200).json({
      user: {
        id: req.user._id,
        fullName: req.user.fullName,
        email: req.user.email,
        referralCode: req.user.referralCode,
      },
      referrals,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDirectReferrals,
  getReferralTree,
};
