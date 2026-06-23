const mongoose = require("mongoose");
const Investment = require("../models/Investment");
const ROIHistory = require("../models/ROIHistory");
const Transaction = require("../models/Transaction");
const User = require("../models/User");

const getDayWindow = (date = new Date()) => {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(startOfDay);
  endOfDay.setDate(endOfDay.getDate() + 1);

  return { startOfDay, endOfDay };
};

const getDateKey = (date = new Date()) => date.toISOString().slice(0, 10);

/**
 * Processes one day's ROI for every active investment.
 *
 * ROI calculation flow:
 * 1. Fetch active investments whose start and end dates include the process date.
 * 2. Calculate roiAmount = investmentAmount * dailyROIPercentage / 100.
 * 3. Create an ROIHistory record marked as Credited.
 * 4. Create a Transaction record with type ROI.
 * 5. Increment the user's walletBalance and totalROIEarned.
 *
 * Duplicate prevention strategy:
 * - Each ROI transaction gets a deterministic idempotencyKey using investment id and date.
 * - Before writing, the service also checks whether an ROI transaction for that key exists.
 * - The Transaction model has a unique index on idempotencyKey, so concurrent jobs cannot
 *   credit the same investment twice for the same day.
 *
 * Transaction consistency strategy:
 * - ROIHistory, Transaction, and User balance updates are written inside one MongoDB
 *   session transaction. Either all records are committed, or none are.
 */
const processDailyROI = async (processDate = new Date()) => {
  const session = await mongoose.startSession();
  const { startOfDay, endOfDay } = getDayWindow(processDate);
  const dateKey = getDateKey(startOfDay);

  const summary = {
    processed: 0,
    skippedDuplicates: 0,
    failed: 0,
    totalAmountCredited: 0,
    errors: [],
  };

  try {
    const investments = await Investment.find({
      investmentStatus: "Active",
      startDate: { $lte: endOfDay },
      endDate: { $gte: startOfDay },
    }).lean();

    for (const investment of investments) {
      const roiAmount = Number(
        ((investment.investmentAmount * investment.dailyROIPercentage) / 100).toFixed(2)
      );
      const idempotencyKey = `ROI:${investment._id}:${dateKey}`;

      try {
        await session.withTransaction(async () => {
          const existingTransaction = await Transaction.findOne({
            idempotencyKey,
          }).session(session);

          if (existingTransaction) {
            summary.skippedDuplicates += 1;
            return;
          }

          await ROIHistory.create(
            [
              {
                user: investment.user,
                investment: investment._id,
                roiAmount,
                date: startOfDay,
                status: "Credited",
              },
            ],
            { session }
          );

          await Transaction.create(
            [
              {
                user: investment.user,
                type: "ROI",
                amount: roiAmount,
                description: `Daily ROI credited for ${dateKey}`,
                investment: investment._id,
                status: "SUCCESS",
                date: startOfDay,
                idempotencyKey,
              },
            ],
            { session }
          );

          await User.updateOne(
            { _id: investment.user },
            {
              $inc: {
                walletBalance: roiAmount,
                totalROIEarned: roiAmount,
              },
            },
            { session }
          );

          summary.processed += 1;
          summary.totalAmountCredited += roiAmount;
        });
      } catch (error) {
        if (error.code === 11000) {
          summary.skippedDuplicates += 1;
          continue;
        }

        summary.failed += 1;
        summary.errors.push({
          investment: investment._id,
          message: error.message,
        });
      }
    }

    return summary;
  } finally {
    await session.endSession();
  }
};

module.exports = {
  processDailyROI,
};
