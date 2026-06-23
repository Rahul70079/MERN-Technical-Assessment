import { useEffect, useMemo, useRef } from "react";
import Chart from "chart.js/auto";

const formatDateLabel = (value) => {
  if (!value) {
    return "Unknown";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
  }).format(new Date(value));
};

const buildSeries = (items, amountKey) => {
  const grouped = items.reduce((acc, item) => {
    const key = formatDateLabel(item.date || item.createdAt);
    acc[key] = (acc[key] || 0) + Number(item[amountKey] || item.amount || 0);
    return acc;
  }, {});

  return Object.entries(grouped).map(([date, amount]) => ({ date, amount }));
};

const EarningsChart = ({ roiHistory = [], referralIncome = [] }) => {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const chartData = useMemo(() => {
    const roiSeries = buildSeries(roiHistory, "roiAmount");
    const referralSeries = buildSeries(referralIncome, "incomeAmount");
    const labels = Array.from(
      new Set([...roiSeries.map((item) => item.date), ...referralSeries.map((item) => item.date)])
    );

    return {
      labels: labels.length ? labels : ["No data"],
      roiValues: labels.length
        ? labels.map((label) => roiSeries.find((item) => item.date === label)?.amount || 0)
        : [0],
      referralValues: labels.length
        ? labels.map((label) => referralSeries.find((item) => item.date === label)?.amount || 0)
        : [0],
    };
  }, [roiHistory, referralIncome]);

  useEffect(() => {
    if (!canvasRef.current) {
      return undefined;
    }

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    chartRef.current = new Chart(canvasRef.current, {
      type: "line",
      data: {
        labels: chartData.labels,
        datasets: [
          {
            label: "ROI Earnings Trend",
            data: chartData.roiValues,
            borderColor: "#2563eb",
            backgroundColor: "rgba(37, 99, 235, 0.12)",
            borderWidth: 2,
            tension: 0.35,
            fill: true,
          },
          {
            label: "Referral Income Trend",
            data: chartData.referralValues,
            borderColor: "#16a34a",
            backgroundColor: "rgba(22, 163, 74, 0.12)",
            borderWidth: 2,
            tension: 0.35,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
          },
        },
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    });

    return () => {
      chartRef.current?.destroy();
    };
  }, [chartData]);

  return (
    <section className="panel chart-panel">
      <div className="panel-heading">
        <h2>Earnings Trend</h2>
      </div>
      <div className="chart-box">
        <canvas ref={canvasRef} aria-label="ROI and referral earnings trend" />
      </div>
    </section>
  );
};

export default EarningsChart;
