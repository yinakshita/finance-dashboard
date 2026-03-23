import { Pie } from "react-chartjs-2";
import "./ChartSetup";

export default function ExpensePie({ entries = [] }) {

  const expenses = entries.filter(e => e.type === "expense");

  const map = {};
  expenses.forEach(e => {
    map[e.category] = (map[e.category] || 0) + e.amount;
  });

  const labels = Object.keys(map);
  const values = Object.values(map);

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: [
          "#6C63FF",
          "#00C9A7",
          "#FF9671",
          "#FFC75F",
          "#F9F871",
          "#845EC2",
          "#0081CF"
        ],
        borderWidth: 0,
        hoverOffset: 15
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          padding: 20,
          font: { size: 13 }
        }
      },
      tooltip: {
        backgroundColor: "#111",
        padding: 12,
        callbacks: {
          label: (context) => ` ₹${context.parsed}`
        }
      }
    },
    animation: {
      duration: 1200
    }
  };

  if (labels.length === 0) {
    return <p>No expense data yet</p>;
  }

  return <Pie data={data} options={options} />;
}
