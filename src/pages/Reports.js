import jsPDF from "jspdf";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Reports({ entries }) {

  // ===== CSV DOWNLOAD =====
  const downloadCSV = () => {
    const header = ["Type,Category,Amount"];
    const rows = entries.map(
      e => `${e.type},${e.category},${e.amount}`
    );

    const csv = [...header, ...rows].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "finance-report.csv";
    a.click();
  };


  // ===== PDF DOWNLOAD =====
  const downloadPDF = () => {

    const income = entries
      .filter(e => e.type === "income")
      .reduce((s,e)=>s+e.amount,0);

    const expense = entries
      .filter(e => e.type === "expense")
      .reduce((s,e)=>s+e.amount,0);

    const savings = income - expense;

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Financial Report", 20, 20);

    doc.setFontSize(12);
    doc.text(`Total Income: ₹${income}`, 20, 40);
    doc.text(`Total Expense: ₹${expense}`, 20, 50);
    doc.text(`Savings: ₹${savings}`, 20, 60);

    doc.text("Transactions:", 20, 80);

    let y = 90;

    entries.forEach((e) => {
      doc.text(
        `${e.type} | ${e.category} | ₹${e.amount}`,
        20,
        y
      );
      y += 10;
    });

    doc.save("financial-report.pdf");
  };


  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="p-4 w-100">
          <h3>Reports</h3>

          {/* Buttons */}
          <button
            className="btn btn-success mb-3"
            onClick={downloadCSV}
          >
            Download CSV
          </button>

          <button
            className="btn btn-primary mb-3 ms-2"
            onClick={downloadPDF}
          >
            Download Financial Report (PDF)
          </button>

          {/* Table */}
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Type</th>
                <th>Category</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>
              {entries.map((e, i) => (
                <tr key={i}>
                  <td>{e.type}</td>
                  <td>{e.category}</td>
                  <td>₹{e.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>
    </>
  );
}

