const Investment = require("../models/Investment");

const createInvestment = async (req, res, next) => {
  try {
    const {
      investmentAmount,
      planDetails,
      startDate,
      endDate,
      dailyROIPercentage,
    } = req.body;

    if (!investmentAmount || !planDetails || !startDate || !endDate || dailyROIPercentage === undefined) {
      return res.status(400).json({
        message: "investmentAmount, planDetails, startDate, endDate and dailyROIPercentage are required",
      });
    }

    if (Number(investmentAmount) <= 0) {
      return res.status(400).json({ message: "investmentAmount must be greater than 0" });
    }

    const investment = await Investment.create({
      user: req.user._id,
      investmentAmount,
      planDetails,
      startDate,
      endDate,
      dailyROIPercentage,
    });

    res.status(201).json({
      message: "Investment created successfully",
      investment,
    });
  } catch (error) {
    next(error);
  }
};

const getInvestments = async (req, res, next) => {
  try {
    const investments = await Investment.find({ user: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({
      count: investments.length,
      investments,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createInvestment,
  getInvestments,
};
