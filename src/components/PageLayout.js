import "../styles/layout.css";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function PageLayout({ title, children }) {

  return (

    <div className="app-bg">

      <Navbar />

      <div className="d-flex mt-3">

        <Sidebar />

        <div className="flex-grow-1 ms-4">

          <div className="page-card">

            <h2 className="page-title">{title}</h2>

            <div className="page-content">

              {children}

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}