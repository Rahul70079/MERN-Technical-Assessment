const mongoose = require("mongoose");
const ReferralIncome = require("../models/ReferralIncome");
const Transaction = require("../models/Transaction");
const User = require("../models/User");

const LEVEL_PERCENTAGES = {
  1: 10,
  2: 5,
  3: 2,
};

const getDateKey = (date = new Date()) => date.toISOString().slice(0, 10);

/**
 * Finds eligible parents from the referred user's uplines.
 *
 * Referral traversal flow:
 * 1. Start from the investing user.
 * 2. Read that user's referredBy value.
 * 3. Move upward until the configured max level is reached or no parent exists.
 * 4. Return each parent with its referral level and configured percentage.
 */
const collectUplines = async (currentUserId, level, maxLevel, visitedUsers, uplines) => {
  if (level > maxLevel) {
    return uplines;
  }

  const currentUser = await User.findById(currentUserId).select("referredBy").lean();

  if (!currentUser || !currentUser.referredBy) {
    return uplines;
  }

  const parentId = currentUser.referredBy;
  const parentKey = parentId.toString();

  if (visitedUsers.has(parentKey)) {
    return uplines;
  }

  visitedUsers.add(parentKey);

  const parent = await User.findById(parentId)
    .select("_id referredBy accountStatus")
    .lean();

  if (!parent) {
    return uplines;
  }

  if (parent.accountStatus === "Active" && LEVEL_PERCENTAGES[level]) {
    uplines.push({
      user: parent._id,
      level,
      percentage: LEVEL_PERCENTAGES[level],
    });
  }

  return collectUplines(parent._id, level + 1, maxLevel, visitedUsers, uplines);
};

const getEligibleUplines = async (userId, maxLevel = 3) => {
  return collectUplines(userId, 1, maxLevel, new Set([userId.toString()]), []);
};

/**
 * Distributes level income for a user's investment.
 *
 * Duplicate prevention strategy:
 * - Each level-income transaction gets a deterministic idempotencyKey using
 *   parent user id, investing user id, level, investment amount, and date.
 * - The Transaction model enforces idempotencyKey uniqueness.
 *
 * Transaction consistency strategy:
 * - ReferralIncome, Transaction, and User balance updates happen inside one
 *   MongoDB session transaction for each upline. A failed write rolls back the
 *   related income record and balance change.
 */
const distributeLevelIncome = async (userId, investmentAmount, processDate = new Date()) => {
  if (!userId || !investmentAmount || Number(investmentAmount) <= 0) {
    throw new Error("Valid userId and investmentAmount are required");
  }

  const session = await mongoose.startSession();
  const dateKey = getDateKey(processDate);
  const uplines = await getEligibleUplines(userId);

  const summary = {
    processed: 0,
    skippedDuplicates: 0,
    failed: 0,
    totalAmountDistributed: 0,
    levels: [],
    errors: [],
  };

  try {
    for (const upline of uplines) {
      const incomeAmount = Number(
        ((Number(investmentAmount) * upline.percentage) / 100).toFixed(2)
      );
      const idempotencyKey = `LEVEL_INCOME:${upline.user}:${userId}:${upline.level}:${Number(
        investmentAmount
      ).toFixed(2)}:${dateKey}`;

      try {
        await session.withTransaction(async () => {
          const existingTransaction = await Transaction.findOne({
            idempotencyKey,
          }).session(session);

          if (existingTransaction) {
            summary.skippedDuplicates += 1;
            return;
          }

          await ReferralIncome.create(
            [
              {
                user: upline.user,
                generatedBy: userId,
                referralLevel: upline.level,
                incomeAmount,
                date: processDate,
              },
            ],
            { session }
          );

          await Transaction.create(
            [
              {
                user: upline.user,
                type: "LEVEL_INCOME",
                amount: incomeAmount,
                description: `Level ${upline.level} income from user ${userId}`,
                status: "SUCCESS",
                date: processDate,
                idempotencyKey,
              },
            ],
            { session }
          );

          await User.updateOne(
            { _id: upline.user },
            {
              $inc: {
                walletBalance: incomeAmount,
                totalLevelIncomeEarned: incomeAmount,
              },
            },
            { session }
          );

          summary.processed += 1;
          summary.totalAmountDistributed += incomeAmount;
          summary.levels.push({
            user: upline.user,
            level: upline.level,
            percentage: upline.percentage,
            incomeAmount,
          });
        });
      } catch (error) {
        if (error.code === 11000) {
          summary.skippedDuplicates += 1;
          continue;
        }

        summary.failed += 1;
        summary.errors.push({
          user: upline.user,
          level: upline.level,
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
  LEVEL_PERCENTAGES,
  distributeLevelIncome,
};
