const mongoose = require("mongoose");

const roiHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    investment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Investment",
      required: true,
    },
    roiAmount: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ["Pending", "Credited"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

roiHistorySchema.index({ user: 1 });
roiHistorySchema.index({ investment: 1 });

module.exports = mongoose.model("ROIHistory", roiHistorySchema);
