import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function BankComparison() {

  const banks = [
    { name: "SBI", rate: 8.5, type: "Home Loan" },
    { name: "HDFC", rate: 8.7, type: "Home Loan" },
    { name: "ICICI", rate: 8.9, type: "Home Loan" },
    { name: "Axis Bank", rate: 9.1, type: "Personal Loan" },
  ];

  const bestBank = banks.reduce((min, bank) =>
    bank.rate < min.rate ? bank : min
  );

  return (
    <>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <div className="p-4 w-100">
          <h3>Bank Comparison</h3>

          <div className="card p-4 shadow-sm">
            <table className="table">
              <thead>
                <tr>
                  <th>Bank</th>
                  <th>Interest Rate (%)</th>
                  <th>Loan Type</th>
                </tr>
              </thead>
              <tbody>
                {banks.map((bank, index) => (
                  <tr
                    key={index}
                    className={
                      bank.name === bestBank.name ? "table-success" : ""
                    }
                  >
                    <td>{bank.name}</td>
                    <td>{bank.rate}%</td>
                    <td>{bank.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="alert alert-success mt-3">
              ✅ Best Option: <strong>{bestBank.name}</strong> with lowest
              interest rate ({bestBank.rate}%)
            </div>
          </div>
        </div>
      </div>
    </>
  );
}