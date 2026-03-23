import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function DataInput({
  entries,
  addEntry,
  deleteEntry,
  updateEntry
}) {
  const [form, setForm] = useState({
    type: "expense",
    category: "",
    amount: ""
  });

  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.category || !form.amount) return;

    const item = {
      type: form.type,
      category: form.category,
      amount: Number(form.amount)
    };

    if (editIndex === null) {
      addEntry(item);
    } else {
      updateEntry(editIndex, item);
      setEditIndex(null);
    }

    setForm({ type: "expense", category: "", amount: "" });
  };

  const handleEdit = (i) => {
    const e = entries[i];
    setForm(e);
    setEditIndex(i);
  };

  return (
    <>
      <Navbar />
      <div className="d-flex">
        <Sidebar />

        <div className="p-4 w-100">
          <h3>Data Input</h3>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="row g-3 mb-4">

            <div className="col-md-3">
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="form-select"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <div className="col-md-4">
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Category"
                className="form-control"
                required
              />
            </div>

            <div className="col-md-3">
              <input
                name="amount"
                type="number"
                value={form.amount}
                onChange={handleChange}
                placeholder="Amount"
                className="form-control"
                required
              />
            </div>

            <div className="col-md-2">
              <button className="btn btn-primary w-100">
                {editIndex === null ? "Add" : "Update"}
              </button>
            </div>

          </form>

          {/* TABLE */}
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Type</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {entries.map((r, i) => (
                <tr key={i}>
                  <td>{r.type}</td>
                  <td>{r.category}</td>
                  <td>₹{r.amount}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleEdit(i)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => deleteEntry(i)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>
    </>
  );
}
