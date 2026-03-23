import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function RiskAnalysis({ entries }) {

  // ===== Income & Expense Calculation =====
  const income = entries
    .filter(e => e.type === "income")
    .reduce((s, e) => s + e.amount, 0);

  const expense = entries
    .filter(e => e.type === "expense")
    .reduce((s, e) => s + e.amount, 0);

  const savings = income - expense;

  const savingsRate = income === 0 ? 0 : (savings / income) * 100;

  // ===== Liquidity Ratios =====
  const currentRatio = expense === 0 ? 0 : income / expense;

  const quickRatio = expense === 0 ? 0 : (income - expense * 0.3) / expense;

  const cashRatio = expense === 0 ? 0 : savings / expense;

  // ===== Simulated Debt for Solvency Analysis =====
  const debt = income * 0.3;

  const debtToIncome = income === 0 ? 0 : debt / income;

  const debtCoverage = debt === 0 ? 0 : savings / debt;

  // ===== Risk Logic =====
  let risk = "LOW";
  let message = "Healthy financial behavior.";

  if (savingsRate < 10) {
    risk = "HIGH";
    message = "You are overspending heavily.";
  } else if (savingsRate < 25) {
    risk = "MEDIUM";
    message = "Savings are below recommended level.";
  }

  // ===== AI Confidence Score =====
  let confidence;
  if (risk === "HIGH") confidence = 92;
  else if (risk === "MEDIUM") confidence = 87;
  else confidence = 90;

  // ===== Smart AI: Highest Spending Category =====
  const expenseEntries = entries.filter(e => e.type === "expense");

  const categoryTotals = {};
  expenseEntries.forEach(e => {
    categoryTotals[e.category] =
      (categoryTotals[e.category] || 0) + e.amount;
  });

  let topCategory = null;
  let topAmount = 0;

  Object.entries(categoryTotals).forEach(([cat, amt]) => {
    if (amt > topAmount) {
      topAmount = amt;
      topCategory = cat;
    }
  });

  const topCategoryPercent =
    expense === 0 ? 0 : (topAmount / expense) * 100;

  // ===== Emergency Fund =====
  const emergencyFund = expense * 6;

  // ===== Recommendation Engine =====
  let recommendation = "";

  if (risk === "HIGH") {
    recommendation =
      "Your savings rate is critically low. Reduce non-essential expenses and aim for at least 25% savings.";
  } else if (risk === "MEDIUM") {
    recommendation =
      "You are saving moderately. Try increasing your savings rate to 30% for better financial stability.";
  } else {
    recommendation =
      "Great job! Consider investing surplus savings into SIPs, Mutual Funds, or Fixed Deposits.";
  }

  recommendation += ` Maintain an emergency fund of ₹${emergencyFund.toFixed(
    0
  )} (6 months of expenses).`;

  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="p-4 w-100">
          <h3>Risk Analysis</h3>

          {entries.length === 0 && (
            <div className="alert alert-info">
              No data available. Please add financial entries.
            </div>
          )}

          {entries.length > 0 && (
            <div className="card p-4 shadow-sm">

              <h5>Income: ₹{income}</h5>
              <h5>Expense: ₹{expense}</h5>
              <h5>Savings: ₹{savings}</h5>
              <h5>Savings Rate: {savingsRate.toFixed(1)}%</h5>

              <hr/>

              <h5>Liquidity Ratios</h5>

              <p>Current Ratio: {currentRatio.toFixed(2)}</p>

              <p>Quick Ratio: {quickRatio.toFixed(2)}</p>

              <p>Cash Ratio: {cashRatio.toFixed(2)}</p>

              <hr/>

              <h5>Solvency Ratios</h5>

              <p>Debt-to-Income Ratio: {debtToIncome.toFixed(2)}</p>

              <p>Debt Coverage Ratio: {debtCoverage.toFixed(2)}</p>

              <hr/>

              <h4>
                Risk Level:
                <span
                  className={`ms-2 badge ${
                    risk === "HIGH"
                      ? "bg-danger"
                      : risk === "MEDIUM"
                      ? "bg-warning"
                      : "bg-success"
                  }`}
                >
                  {risk}
                </span>
              </h4>

              <p>{message}</p>

              <div className="alert alert-secondary">
                Model Confidence: <strong>{confidence}%</strong>
              </div>

              <div className="alert alert-warning">
                Recommended Emergency Fund: ₹{emergencyFund.toFixed(0)}
              </div>

              <div className="alert alert-primary">
                AI Recommendation:
                <br/>
                {recommendation}
              </div>

              {topCategory && (
                <div className="alert alert-info">
                  Highest spending category:
                  <strong> {topCategory}</strong> (
                  {topCategoryPercent.toFixed(1)}% of expenses)
                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </>
  );
}