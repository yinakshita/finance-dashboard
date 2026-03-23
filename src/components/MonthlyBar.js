import { Bar } from "react-chartjs-2";
import "./ChartSetup";

export default function MonthlyBar({ entries = [] }) {

  const expenseTotal = entries
    .filter(e => e.type === "expense")
    .reduce((s, e) => s + e.amount, 0);

  const incomeTotal = entries
    .filter(e => e.type === "income")
    .reduce((s, e) => s + e.amount, 0);

  const data = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        label: "Amount (₹)",
        data: [incomeTotal, expenseTotal],
        backgroundColor: ["#00c6ff", "#ff4b2b"],
        borderRadius: 12,
        borderSkipped: false
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => ` ₹${context.parsed.y}`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  return <Bar data={data} options={options} />;
}