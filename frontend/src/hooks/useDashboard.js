import { useCallback, useEffect, useMemo, useState } from "react";
import { dashboardApi, getErrorMessage } from "../services/api";

const normalizeArrayPayload = (payload, keys) => {
  if (Array.isArray(payload)) {
    return payload;
  }

  for (const key of keys) {
    if (Array.isArray(payload?.[key])) {
      return payload[key];
    }
  }

  return [];
};

const safeOptionalRequest = async (request) => {
  try {
    return await request();
  } catch (error) {
    if (error.response?.status === 404) {
      return null;
    }

    throw error;
  }
};

export const useDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [investments, setInvestments] = useState([]);
  const [roiHistory, setROIHistory] = useState([]);
  const [referralIncome, setReferralIncome] = useState([]);
  const [directReferrals, setDirectReferrals] = useState([]);
  const [referralTree, setReferralTree] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [
        dashboardData,
        investmentsData,
        directReferralsData,
        referralTreeData,
        roiHistoryData,
        referralIncomeData,
      ] = await Promise.all([
        dashboardApi.getDashboard(),
        dashboardApi.getInvestments(),
        dashboardApi.getDirectReferrals(),
        dashboardApi.getReferralTree(),
        safeOptionalRequest(dashboardApi.getROIHistory),
        safeOptionalRequest(dashboardApi.getReferralIncomeHistory),
      ]);

      setDashboard(dashboardData);
      setInvestments(normalizeArrayPayload(investmentsData, ["investments", "data"]));
      setDirectReferrals(normalizeArrayPayload(directReferralsData, ["referrals", "data"]));
      setReferralTree(referralTreeData);
      setROIHistory(normalizeArrayPayload(roiHistoryData, ["roiHistory", "history", "data"]));
      setReferralIncome(
        normalizeArrayPayload(referralIncomeData, ["referralIncome", "incomes", "data"])
      );
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const dailyROI = useMemo(() => {
    if (roiHistory.length > 0) {
      return roiHistory.reduce((total, item) => total + Number(item.roiAmount || 0), 0);
    }

    return investments.reduce((total, investment) => {
      const amount = Number(investment.investmentAmount || 0);
      const percentage = Number(investment.dailyROIPercentage || 0);
      return total + (amount * percentage) / 100;
    }, 0);
  }, [investments, roiHistory]);

  return {
    dashboard,
    investments,
    roiHistory,
    referralIncome,
    directReferrals,
    referralTree,
    dailyROI,
    loading,
    error,
    refetch: fetchDashboard,
  };
};
