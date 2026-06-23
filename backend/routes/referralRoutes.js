const express = require("express");
const {
  getDirectReferrals,
  getReferralTree,
} = require("../controllers/referralController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/direct", protect, getDirectReferrals);
router.get("/tree", protect, getReferralTree);

module.exports = router;
