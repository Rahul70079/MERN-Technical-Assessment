const cron = require("node-cron");
const { processDailyROI } = require("../services/roiService");

let roiCronTask = null;
let isROIProcessing = false;

/**
 * Cron expression: "0 0 * * *"
 * - minute: 0
 * - hour: 0
 * - day of month: every day
 * - month: every month
 * - day of week: every day
 *
 * This runs ROI processing every day at 12:00 AM server time.
 *
 * Duplicate prevention strategy:
 * - processDailyROI() creates deterministic Transaction.idempotencyKey values.
 * - Transaction.idempotencyKey has a unique index, so accidental double runs skip
 *   previously credited ROI safely.
 * - ROIHistory records are written in the same MongoDB transaction as the wallet
 *   update and Transaction record.
 *
 * Recovery behavior:
 * - Errors are caught and logged here so the Express server does not crash.
 * - A process-level isROIProcessing guard prevents overlapping executions in the
 *   same Node.js process.
 * - If a previous run partially fails, future cron runs can continue processing.
 */
const startROICron = () => {
  if (roiCronTask) {
    return roiCronTask;
  }

  roiCronTask = cron.schedule(
    "0 0 * * *",
    async () => {
      if (isROIProcessing) {
        console.warn("[ROI CRON] Previous ROI processing is still running. Skipping this run.");
        return;
      }

      isROIProcessing = true;
      const startedAt = new Date();

      console.log(`[ROI CRON] Started at ${startedAt.toISOString()}`);

      try {
        const summary = await processDailyROI(startedAt);

        console.log("[ROI CRON] Completed successfully", {
          completedAt: new Date().toISOString(),
          ...summary,
        });
      } catch (error) {
        console.error("[ROI CRON] Failed", {
          failedAt: new Date().toISOString(),
          message: error.message,
          stack: error.stack,
        });
      } finally {
        isROIProcessing = false;
      }
    },
    {
      scheduled: true,
    }
  );

  console.log("[ROI CRON] Scheduler initialized. Daily ROI runs at 12:00 AM server time.");
  return roiCronTask;
};

const stopROICron = () => {
  if (roiCronTask) {
    roiCronTask.stop();
    roiCronTask = null;
    console.log("[ROI CRON] Scheduler stopped.");
  }
};

module.exports = {
  startROICron,
  stopROICron,
};
