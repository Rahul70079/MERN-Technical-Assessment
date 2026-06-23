import DashboardCards from "../components/DashboardCards";
import EarningsChart from "../components/EarningsChart";
import ErrorMessage from "../components/ErrorMessage";
import InvestmentHistoryTable from "../components/InvestmentHistoryTable";
import Loader from "../components/Loader";
import ReferralIncomeTable from "../components/ReferralIncomeTable";
import ReferralTree from "../components/ReferralTree";
import ROIHistoryTable from "../components/ROIHistoryTable";
import { useDashboard } from "../hooks/useDashboard";

const Dashboard = () => {
  const {
    dashboard,
    investments,
    roiHistory,
    referralIncome,
    directReferrals,
    referralTree,
    dailyROI,
    loading,
    error,
    refetch,
  } = useDashboard();

  if (loading) {
    return (
      <main className="dashboard-page">
        <DashboardStyles />
        <Loader />
      </main>
    );
  }

  return (
    <main className="dashboard-page">
      <DashboardStyles />

      <header className="dashboard-header">
        <div>
          <p>Performance Overview</p>
          <h1>Dashboard</h1>
        </div>
        <button type="button" onClick={refetch}>
          Refresh
        </button>
      </header>

      <ErrorMessage message={error} onRetry={refetch} />

      {!error && (
        <>
          <DashboardCards dashboard={dashboard} dailyROI={dailyROI} />

          <div className="dashboard-grid">
            <EarningsChart roiHistory={roiHistory} referralIncome={referralIncome} />
            <ReferralTree tree={referralTree} directReferrals={directReferrals} />
          </div>

          <div className="table-stack">
            <InvestmentHistoryTable investments={investments} />
            <ROIHistoryTable roiHistory={roiHistory} />
            <ReferralIncomeTable referralIncome={referralIncome} />
          </div>
        </>
      )}
    </main>
  );
};

const DashboardStyles = () => (
  <style>{`
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      background: #f4f7fb;
      color: #172033;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    .dashboard-page {
      min-height: 100vh;
      padding: 28px;
    }

    .dashboard-header {
      align-items: center;
      display: flex;
      gap: 16px;
      justify-content: space-between;
      margin: 0 auto 24px;
      max-width: 1240px;
    }

    .dashboard-header p {
      color: #64748b;
      font-size: 14px;
      font-weight: 700;
      margin: 0 0 6px;
      text-transform: uppercase;
    }

    .dashboard-header h1 {
      font-size: 32px;
      line-height: 1.15;
      margin: 0;
    }

    button {
      background: #2563eb;
      border: 0;
      border-radius: 8px;
      color: #ffffff;
      cursor: pointer;
      font-size: 14px;
      font-weight: 700;
      min-height: 42px;
      padding: 0 18px;
    }

    button:hover {
      background: #1d4ed8;
    }

    .dashboard-cards,
    .dashboard-grid,
    .table-stack,
    .error-message,
    .loader-wrap {
      margin-left: auto;
      margin-right: auto;
      max-width: 1240px;
    }

    .dashboard-cards {
      display: grid;
      gap: 16px;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      margin-bottom: 18px;
    }

    .metric-card,
    .panel {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
    }

    .metric-card {
      min-height: 116px;
      overflow: hidden;
      padding: 20px;
      position: relative;
    }

    .metric-card::before {
      content: "";
      height: 4px;
      left: 0;
      position: absolute;
      right: 0;
      top: 0;
    }

    .metric-card-blue::before {
      background: #2563eb;
    }

    .metric-card-green::before {
      background: #16a34a;
    }

    .metric-card-violet::before {
      background: #7c3aed;
    }

    .metric-card-amber::before {
      background: #d97706;
    }

    .metric-card span {
      color: #64748b;
      display: block;
      font-size: 14px;
      margin-bottom: 12px;
    }

    .metric-card strong {
      color: #0f172a;
      display: block;
      font-size: 26px;
      line-height: 1.15;
      overflow-wrap: anywhere;
    }

    .dashboard-grid {
      display: grid;
      gap: 18px;
      grid-template-columns: minmax(0, 1.35fr) minmax(320px, 0.65fr);
      margin-bottom: 18px;
    }

    .panel {
      min-width: 0;
      padding: 20px;
    }

    .panel-heading {
      align-items: center;
      display: flex;
      gap: 12px;
      justify-content: space-between;
      margin-bottom: 16px;
    }

    .panel-heading h2 {
      font-size: 18px;
      margin: 0;
    }

    .panel-heading span {
      color: #64748b;
      font-size: 13px;
      font-weight: 700;
    }

    .chart-box {
      height: 340px;
      position: relative;
    }

    .table-stack {
      display: grid;
      gap: 18px;
    }

    .table-scroll {
      overflow-x: auto;
      width: 100%;
    }

    table {
      border-collapse: collapse;
      width: 100%;
    }

    th,
    td {
      border-bottom: 1px solid #e2e8f0;
      padding: 14px 12px;
      text-align: left;
      vertical-align: middle;
      white-space: nowrap;
    }

    th {
      color: #475569;
      font-size: 12px;
      text-transform: uppercase;
    }

    td {
      color: #1e293b;
      font-size: 14px;
    }

    .status-pill {
      background: #e8f5ee;
      border-radius: 999px;
      color: #15803d;
      display: inline-flex;
      font-size: 12px;
      font-weight: 800;
      padding: 6px 10px;
    }

    .empty-state,
    .empty-tree {
      color: #64748b;
      padding: 18px 0;
      text-align: center;
    }

    .root-user {
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-bottom: 14px;
      padding: 14px;
    }

    .root-user span,
    .tree-node span,
    .tree-node small {
      color: #64748b;
      overflow-wrap: anywhere;
    }

    .referral-tree,
    .referral-tree ul {
      list-style: none;
      margin: 0;
      padding-left: 18px;
    }

    .referral-tree {
      padding-left: 0;
    }

    .referral-tree li {
      border-left: 1px solid #cbd5e1;
      margin: 0 0 10px;
      padding-left: 14px;
    }

    .tree-node {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      display: grid;
      gap: 4px;
      padding: 12px;
    }

    .loader-wrap {
      align-items: center;
      color: #475569;
      display: flex;
      gap: 12px;
      justify-content: center;
      min-height: 65vh;
    }

    .loader-spinner {
      animation: spin 0.8s linear infinite;
      border: 3px solid #dbeafe;
      border-top-color: #2563eb;
      border-radius: 50%;
      height: 34px;
      width: 34px;
    }

    .error-message {
      align-items: center;
      background: #fff7ed;
      border: 1px solid #fed7aa;
      border-radius: 8px;
      color: #9a3412;
      display: flex;
      gap: 16px;
      justify-content: space-between;
      margin-bottom: 18px;
      padding: 16px;
    }

    .error-message p {
      margin: 4px 0 0;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (max-width: 960px) {
      .dashboard-cards,
      .dashboard-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .dashboard-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 640px) {
      .dashboard-page {
        padding: 18px;
      }

      .dashboard-header {
        align-items: flex-start;
        flex-direction: column;
      }

      .dashboard-header h1 {
        font-size: 26px;
      }

      .dashboard-cards {
        grid-template-columns: 1fr;
      }

      .metric-card strong {
        font-size: 22px;
      }

      .panel {
        padding: 16px;
      }

      table,
      thead,
      tbody,
      th,
      td,
      tr {
        display: block;
      }

      thead {
        display: none;
      }

      tr {
        border-bottom: 1px solid #e2e8f0;
        padding: 10px 0;
      }

      td {
        align-items: center;
        border-bottom: 0;
        display: flex;
        justify-content: space-between;
        min-height: 40px;
        padding: 8px 0;
        text-align: right;
        white-space: normal;
      }

      td::before {
        color: #64748b;
        content: attr(data-label);
        font-size: 12px;
        font-weight: 800;
        padding-right: 16px;
        text-align: left;
        text-transform: uppercase;
      }

      .empty-state {
        display: block;
        text-align: center;
      }

      .empty-state::before {
        content: "";
        display: none;
      }

      .error-message {
        align-items: flex-start;
        flex-direction: column;
      }
    }
  `}</style>
);

export default Dashboard;
