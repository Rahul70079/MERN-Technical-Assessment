const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const DashboardCards = ({ dashboard, dailyROI }) => {
  const cards = [
    {
      label: "Total Investments",
      value: currencyFormatter.format(dashboard?.totalInvestments || 0),
      tone: "blue",
    },
    {
      label: "Daily ROI",
      value: currencyFormatter.format(dailyROI || 0),
      tone: "green",
    },
    {
      label: "Total Level Income",
      value: currencyFormatter.format(dashboard?.totalLevelIncomeEarned || 0),
      tone: "violet",
    },
    {
      label: "Wallet Balance",
      value: currencyFormatter.format(dashboard?.walletBalance || 0),
      tone: "amber",
    },
  ];

  return (
    <section className="dashboard-cards" aria-label="Dashboard summary">
      {cards.map((card) => (
        <article className={`metric-card metric-card-${card.tone}`} key={card.label}>
          <span>{card.label}</span>
          <strong>{card.value}</strong>
        </article>
      ))}
    </section>
  );
};

export default DashboardCards;
