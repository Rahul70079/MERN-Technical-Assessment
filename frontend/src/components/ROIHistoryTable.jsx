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

const ROIHistoryTable = ({ roiHistory = [] }) => {
  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>ROI History</h2>
        <span>{roiHistory.length} records</span>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Investment</th>
              <th>ROI Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {roiHistory.length ? (
              roiHistory.map((item) => (
                <tr key={item._id}>
                  <td data-label="Date">{formatDate(item.date || item.createdAt)}</td>
                  <td data-label="Investment">{item.investment?._id || item.investment || "-"}</td>
                  <td data-label="ROI Amount">{formatCurrency(item.roiAmount || item.amount)}</td>
                  <td data-label="Status">
                    <span className="status-pill">{item.status || "Credited"}</span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="empty-state" colSpan="4">
                  No ROI history available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ROIHistoryTable;
