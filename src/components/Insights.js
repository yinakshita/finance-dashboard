export default function Insights({ entries }) {

    const income = entries
      .filter(e => e.type === "income")
      .reduce((s,e)=>s+e.amount,0);
  
    const expense = entries
      .filter(e => e.type === "expense")
      .reduce((s,e)=>s+e.amount,0);
  
    const savingsRate =
      income === 0 ? 0 : ((income-expense)/income)*100;
  
    let insight = "";
  
    if(savingsRate < 10){
      insight = "Your savings rate is very low. Reduce non-essential spending.";
    }
    else if(savingsRate < 25){
      insight = "Savings are moderate. Increasing savings to 30% would improve financial health.";
    }
    else{
      insight = "Great job. You have a healthy savings rate.";
    }
  
    return(
      <div className="alert alert-info">
        <strong>Key Financial Insight:</strong><br/>
        {insight}
      </div>
    )
  }