const express = require("express");
const {
  createInvestment,
  getInvestments,
} = require("../controllers/investmentController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").post(protect, createInvestment).get(protect, getInvestments);

module.exports = router;
