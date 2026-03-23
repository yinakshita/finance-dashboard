export default function HealthScore({ income, expense }) {

    const savings = income - expense;
  
    const savingsRate =
      income === 0 ? 0 : (savings / income) * 100;
  
    const cashRatio =
      expense === 0 ? 0 : savings / expense;
  
    const expenseRatio =
      income === 0 ? 0 : (expense / income) * 100;
  
    // ===== Composite Score =====
    let score = 0;
  
    // Savings contribution
    if (savingsRate >= 40) score += 40;
    else if (savingsRate >= 25) score += 30;
    else if (savingsRate >= 10) score += 20;
    else score += 10;
  
    // Liquidity contribution
    if (cashRatio >= 1) score += 30;
    else if (cashRatio >= 0.5) score += 20;
    else score += 10;
  
    // Expense control contribution
    if (expenseRatio <= 50) score += 30;
    else if (expenseRatio <= 70) score += 20;
    else score += 10;
  
    // ===== Color Logic =====
    let color = "bg-danger";
  
    if (score >= 80) color = "bg-success";
    else if (score >= 60) color = "bg-warning";
  
    return (
      <div className="card p-4 shadow-sm mt-4">
  
        <h5>Financial Health Score</h5>
  
        <h2>{score}/100</h2>
  
        <div className="progress" style={{ height: "25px" }}>
          <div
            className={`progress-bar ${color}`}
            style={{ width: `${score}%` }}
          >
            {score}
          </div>
        </div>
  
        <small className="text-muted">
          Score based on savings rate, liquidity, and expense control.
        </small>
  
      </div>
    );
  }