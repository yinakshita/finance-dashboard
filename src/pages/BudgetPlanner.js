import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useState } from "react";


export default function BudgetPlanner() {

  const [budgets, setBudgets] = useState({
    food: "",
    travel: "",
    shopping: "",
    entertainment: ""
  });

  const handleChange = (e) => {
    setBudgets({
      ...budgets,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <Navbar />
      <div className="d-flex">
        <Sidebar />

        <div className="p-4 w-100">
          <h3>Budget Planner</h3>

          <div className="card p-4">

            <input
              name="food"
              placeholder="Food Budget"
              onChange={handleChange}
              className="form-control mb-2"
            />

            <input
              name="travel"
              placeholder="Travel Budget"
              onChange={handleChange}
              className="form-control mb-2"
            />

            <input
              name="shopping"
              placeholder="Shopping Budget"
              onChange={handleChange}
              className="form-control mb-2"
            />

            <input
              name="entertainment"
              placeholder="Entertainment Budget"
              onChange={handleChange}
              className="form-control mb-2"
            />

          </div>

        </div>
      </div>
    </>
  );
}