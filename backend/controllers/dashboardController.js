const mongoose = require("mongoose");
const Investment = require("../models/Investment");
const User = require("../models/User");

const getDashboard = async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user._id);

    const [investmentSummary, user] = await Promise.all([
      Investment.aggregate([
        { $match: { user: userId } },
        {
          $group: {
            _id: null,
            totalInvestments: { $sum: "$investmentAmount" },
            investmentCount: { $sum: 1 },
          },
        },
      ]),
      User.findById(req.user._id).select(
        "walletBalance totalROIEarned totalLevelIncomeEarned"
      ),
    ]);

    const summary = investmentSummary[0] || {
      totalInvestments: 0,
      investmentCount: 0,
    };

    res.status(200).json({
      totalInvestments: summary.totalInvestments,
      investmentCount: summary.investmentCount,
      totalROIEarned: user.totalROIEarned,
      totalLevelIncomeEarned: user.totalLevelIncomeEarned,
      walletBalance: user.walletBalance,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboard,
};
