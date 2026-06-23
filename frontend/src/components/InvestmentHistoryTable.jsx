const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(value || 0));

const formatDate = (value) => {
  if (!value) {
    return "-";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
};

const InvestmentHistoryTable = ({ investments = [] }) => {
  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>Investment History</h2>
        <span>{investments.length} records</span>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Plan</th>
              <th>Amount</th>
              <th>Daily ROI</th>
              <th>Start</th>
              <th>End</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {investments.length ? (
              investments.map((investment) => (
                <tr key={investment._id}>
                  <td data-label="Plan">{investment.planDetails}</td>
                  <td data-label="Amount">{formatCurrency(investment.investmentAmount)}</td>
                  <td data-label="Daily ROI">{investment.dailyROIPercentage}%</td>
                  <td data-label="Start">{formatDate(investment.startDate)}</td>
                  <td data-label="End">{formatDate(investment.endDate)}</td>
                  <td data-label="Status">
                    <span className="status-pill">{investment.investmentStatus}</span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="empty-state" colSpan="6">
                  No investments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default InvestmentHistoryTable;
