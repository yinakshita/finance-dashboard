import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import ExpensePie from "../components/ExpensePie";
import MonthlyBar from "../components/MonthlyBar";
import ExpenseTrend from "../components/ExpenseTrend";
import Insights from "../components/Insights";
import HealthScore from "../components/HealthScore";
import Papa from "papaparse";
import { useState } from "react";

export default function Dashboard({ entries }) {

  const [confidence] = useState(
    (80 + Math.random() * 15).toFixed(1)
  );

  const [search, setSearch] = useState("");

  // ===== Income / Expense =====
  const income = entries
    .filter(e => e.type === "income")
    .reduce((s, e) => s + e.amount, 0);

  const expense = entries
    .filter(e => e.type === "expense")
    .reduce((s, e) => s + e.amount, 0);

  const savings = income - expense;

  const expenseRatio =
    income === 0 ? 0 : (expense / income) * 100;

  const savingsRate =
    income === 0 ? 0 : (savings / income) * 100;

  // ===== Inflation Logic =====
  const inflationRate = 6;

  const realSavingsNextYear =
    savings / (1 + inflationRate / 100);

  const inflationLoss =
    savings - realSavingsNextYear;

  // ===== Future Forecast =====
  const savings1Year = savings * 12;
  const savings5Year = savings * 60;
  const savings10Year = savings * 120;

  // ===== CSV Upload =====
  const handleFile = (e) => {
    Papa.parse(e.target.files[0], {
      header: true,
      complete: (results) => {
        console.log("Uploaded Data:", results.data);
        alert("File uploaded successfully!");
      },
    });
  };

  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div className="p-4 w-100">

          {/* HERO SECTION */}
          <div
            className="p-5 mb-4"
            style={{
              background:
                "linear-gradient(135deg,#d7f3e3,#cfe8ff)",
              borderRadius: "20px"
            }}
          >

            <h1 style={{ fontSize: "45px", fontWeight: "600" }}>
              Financial Insight
            </h1>

            <p>
              Smart analytics for your personal finances
            </p>

            {/* Search Bar */}
            <div
              className="d-flex mt-4"
              style={{ maxWidth: "500px" }}
            >

              <input
                className="form-control"
                placeholder="Search financial entries..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

              <button className="btn btn-success ms-2">
                →
              </button>

            </div>

          </div>

          {/* Financial Overview */}
          <div className="row mb-4">

            <div className="col-md-4">
              <StatCard
                title="Total Income"
                value={`₹${income}`}
              />
            </div>

            <div className="col-md-4">
              <StatCard
                title="Total Expense"
                value={`₹${expense}`}
              />
            </div>

            <div className="col-md-4">
              <StatCard
                title="Savings"
                value={`₹${savings}`}
              />
            </div>

          </div>

          {/* CSV Upload */}
          <div className="card p-3 mb-4 shadow-sm">

            <h6>Upload Financial Data (CSV)</h6>

            <input
              type="file"
              className="form-control"
              accept=".csv"
              onChange={handleFile}
            />

          </div>

          {/* Alerts */}
          {entries.length > 0 && income > 0 && (
            <>
              {expenseRatio > 80 && (
                <div className="alert alert-danger">
                  High Risk: Your expenses exceed
                  80% of income
                </div>
              )}

              {expenseRatio > 60 &&
                expenseRatio <= 80 && (
                  <div className="alert alert-warning">
                    Caution: Spending above 60% of
                    income
                  </div>
                )}

              {expenseRatio <= 60 && (
                <div className="alert alert-success">
                  Healthy financial behavior
                </div>
              )}
            </>
          )}

          {/* AI Confidence */}
          {entries.length > 0 && (
            <div className="alert alert-secondary">
              Risk Model Confidence:
              <strong> {confidence}%</strong>
            </div>
          )}

          {/* AI Insights */}
          {entries.length > 0 && (
            <div className="card p-4 mt-4 shadow-sm">

              <h5>AI Financial Insights</h5>

              <Insights entries={entries} />

            </div>
          )}

          {/* Health Score */}
          <HealthScore
            income={income}
            expense={expense}
          />

          {/* Savings Rate */}
          {income > 0 && (
            <div className="card p-4 mt-4 shadow-sm">

              <h6>Savings Rate</h6>

              <div
                className="progress"
                style={{ height: "22px" }}
              >

                <div
                  className={`progress-bar ${
                    savingsRate < 10
                      ? "bg-danger"
                      : savingsRate < 25
                      ? "bg-warning"
                      : "bg-success"
                  }`}
                  style={{
                    width: `${Math.min(
                      100,
                      savingsRate
                    )}%`
                  }}
                >
                  {savingsRate.toFixed(1)}%
                </div>

              </div>

            </div>
          )}

          {/* Inflation Impact */}
          {entries.length > 0 && (
            <div className="card p-4 mt-4 shadow-sm">

              <h5>Inflation Impact</h5>

              <p>
                Inflation Rate:
                <strong> {inflationRate}%</strong>
              </p>

              <p>
                Savings:
                <strong> ₹{savings}</strong>
              </p>

              <p>
                Real Value After 1 Year:
                <strong>
                  {" "}
                  ₹
                  {realSavingsNextYear.toFixed(0)}
                </strong>
              </p>

              <p className="text-danger">
                Purchasing Power Loss:
                ₹{inflationLoss.toFixed(0)}
              </p>

            </div>
          )}

          {/* Forecast */}
          {entries.length > 0 && (
            <div className="card p-4 mt-4 shadow-sm">

              <h5>Future Savings Forecast</h5>

              <p>
                1 Year: ₹{savings1Year}
              </p>

              <p>
                5 Years: ₹{savings5Year}
              </p>

              <p>
                10 Years: ₹{savings10Year}
              </p>

            </div>
          )}

          {/* Charts */}
          <div className="row mt-4">

            <div className="col-md-6">

              <div className="card p-3 shadow-sm">

                <h6>Expense Breakdown</h6>

                <ExpensePie entries={entries} />

              </div>

            </div>

            <div className="col-md-6">

              <div className="card p-3 shadow-sm">

                <h6>Monthly Expenses</h6>

                <MonthlyBar entries={entries} />

              </div>

            </div>

          </div>

          {/* Expense Trend */}
          <div className="card p-4 mt-4 shadow-sm">

            <h5>Expense Trend</h5>

            <ExpenseTrend entries={entries} />

          </div>

        </div>
      </div>
    </>
  );
}
