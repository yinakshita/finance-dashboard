export default function HeroDashboard() {
    return (
      <div className="hero-card">
  
        <div className="hero-nav">
          <div className="logo">FinInsight</div>
  
          <div className="menu">
            <span>Dashboard</span>
            <span>Analytics</span>
            <span>Reports</span>
          </div>
  
          <button className="contact-btn">Profile</button>
        </div>
  
        <div className="hero-center">
  
          <h1 className="hero-title">
            FINANCIAL INSIGHT
          </h1>
  
          <div className="search-box">
  
            <input
              placeholder="Search expenses, income..."
            />
  
            <button>→</button>
  
          </div>
  
          <p className="hero-sub">
            AI powered personal finance analytics
          </p>
  
        </div>
  
      </div>
    );
  }