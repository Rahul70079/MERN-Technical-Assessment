const mongoose = require("mongoose");

const referralIncomeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    generatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    referralLevel: {
      type: Number,
      required: true,
    },
    incomeAmount: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

referralIncomeSchema.index({ user: 1 });
referralIncomeSchema.index({ generatedBy: 1 });

module.exports = mongoose.model("ReferralIncome", referralIncomeSchema);
