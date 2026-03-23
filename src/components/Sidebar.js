import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div
      className="bg-light p-3"
      style={{ width: 220, minHeight: "100vh" }}
    >
      <h5 className="mb-3">Menu</h5>

      <div className="d-flex flex-column gap-2">

        <Link className="btn btn-outline-dark" to="/dashboard">
          Dashboard
        </Link>

        <Link className="btn btn-outline-dark" to="/data-input">
          Data Input
        </Link>

        <Link className="btn btn-outline-dark" to="/risk">
          Risk Analysis
        </Link>

        <Link className="btn btn-outline-dark" to="/reports">
          Reports
        </Link>

        <Link className="btn btn-outline-dark" to="/budget">
  Budget Planner
</Link>

<Link className="btn btn-outline-dark" to="/goals">
  Savings Goals
</Link>

        {/* ✅ ADD THIS */}
        <Link className="btn btn-outline-dark" to="/banks">
          Bank Comparison
        </Link>

        <Link className="btn btn-outline-dark" to="/">
          Logout
        </Link>

      </div>
    </div>
  );
}