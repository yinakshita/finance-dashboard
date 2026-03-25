import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import BankComparison from "./pages/BankComparison";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DataInput from "./pages/DataInput";
import RiskAnalysis from "./pages/RiskAnalysis";
import Reports from "./pages/Reports";
import BudgetPlanner from "./pages/BudgetPlanner";
import Goals from "./pages/Goals";
import "./styles/hero.css";
import "./styles/dashboard.css";

export default function App() {

  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("financeEntries");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("financeEntries", JSON.stringify(entries));
  }, [entries]);

  const addEntry = (item) => {
    setEntries(prev => [...prev, item]);
  };

  const deleteEntry = (index) => {
    setEntries(prev => prev.filter((_, i) => i !== index));
  };

  const updateEntry = (index, newItem) => {
    setEntries(prev =>
      prev.map((e, i) => (i === index ? newItem : e))
    );
  };

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={<Dashboard entries={entries} />}
        />

        <Route
          path="/data-input"
          element={
            <DataInput
              entries={entries}
              addEntry={addEntry}
              deleteEntry={deleteEntry}
              updateEntry={updateEntry}
            />
          }
        />

        <Route
          path="/risk"
          element={<RiskAnalysis entries={entries} />}
        />

        <Route
          path="/reports"
          element={<Reports entries={entries} />}
        />

        <Route path="/goals" element={<Goals />} />

        <Route path="/budget" element={<BudgetPlanner />} />



        {/* ✅ ADD THIS */}
        <Route
          path="/banks"
          element={<BankComparison />}
        />

      </Routes>
    </BrowserRouter>
  );
}