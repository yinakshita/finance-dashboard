import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Goals() {

  const [target, setTarget] = useState("");
  const [saved, setSaved] = useState("");

  const progress =
    target > 0 ? ((saved / target) * 100).toFixed(1) : 0;

  return (
    <>
      <Navbar />
      <div className="d-flex">
        <Sidebar />

        <div className="p-4 w-100">
          <h3>Savings Goal</h3>

          <div className="card p-4">

            <input
              placeholder="Target Amount"
              className="form-control mb-2"
              onChange={(e) => setTarget(e.target.value)}
            />

            <input
              placeholder="Current Savings"
              className="form-control mb-2"
              onChange={(e) => setSaved(e.target.value)}
            />

            <h5>Progress: {progress}%</h5>

            <div className="progress">
              <div
                className="progress-bar bg-success"
                style={{ width: `${progress}%` }}
              />
            </div>

          </div>
        </div>
      </div>
    </>
  );
}