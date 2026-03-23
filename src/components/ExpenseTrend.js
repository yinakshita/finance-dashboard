import { Line } from "react-chartjs-2";
import "./ChartSetup";

export default function ExpenseTrend({ entries }) {

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const monthlyTotals = new Array(12).fill(0);

  entries
    .filter(e => e.type === "expense")
    .forEach(e => {
      const m = new Date(e.date).getMonth();
      monthlyTotals[m] += e.amount;
    });

  const data = {
    labels: months,
    datasets: [
      {
        label: "Monthly Expenses",
        data: monthlyTotals,
        borderColor: "#ff6384",
        backgroundColor: "rgba(255,99,132,0.2)",
        tension: 0.4
      }
    ]
  };

  return <Line data={data} />;
}