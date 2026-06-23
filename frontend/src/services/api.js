import axios from "axios";

const API_BASE_URL = "http://localhost:5000";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token") || localStorage.getItem("authToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

const getErrorMessage = (error) =>
  error.response?.data?.message || error.message || "Something went wrong";

export const dashboardApi = {
  getDashboard: async () => {
    const { data } = await apiClient.get("/api/dashboard");
    return data;
  },

  getInvestments: async () => {
    const { data } = await apiClient.get("/api/investments");
    return data;
  },

  getDirectReferrals: async () => {
    const { data } = await apiClient.get("/api/referrals/direct");
    return data;
  },

  getReferralTree: async () => {
    const { data } = await apiClient.get("/api/referrals/tree");
    return data;
  },

  getROIHistory: async () => {
    const { data } = await apiClient.get("/api/roi-history");
    return data;
  },

  getReferralIncomeHistory: async () => {
    const { data } = await apiClient.get("/api/referral-income");
    return data;
  },
};

export { apiClient, getErrorMessage };
