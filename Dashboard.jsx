import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div style={{ fontFamily: "Segoe UI, sans-serif", backgroundColor: "#f5f6f8", minHeight: "100vh" }}>
      {/* Navbar */}
      <nav
        className="navbar navbar-expand-lg"
        style={{ backgroundColor: "#ffffff", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}
      >
        <div className="container d-flex justify-content-between align-items-center">
          <h3 className="fw-bold m-0" style={{ color: "#1a1a1a" }}>
            EmployeePortal
          </h3>
          <Link to="/" className="btn btn-outline-secondary rounded-pill px-4">
            Logout
          </Link>
        </div>
      </nav>

      {/* Dashboard Content */}
      <section className="container py-5">
        <h1 className="fw-bold mb-4 text-center">Welcome to Your Dashboard</h1>
        <p className="text-center text-muted" style={{ maxWidth: "600px", margin: "0 auto" }}>
          Here you can manage employee records, view details, and access all features of the Employee Management System.
        </p>

        <div className="row g-4 mt-5">
          <div className="col-md-4">
            <div className="card p-4 h-100" style={{ borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <h5 className="fw-bold mb-3">Employee Records</h5>
              <p style={{ color: "#555" }}>View, add, and edit employee details in one place.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 h-100" style={{ borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <h5 className="fw-bold mb-3">Analytics</h5>
              <p style={{ color: "#555" }}>Monitor employee performance and system usage efficiently.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 h-100" style={{ borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <h5 className="fw-bold mb-3">Settings</h5>
              <p style={{ color: "#555" }}>Manage system preferences and user accounts securely.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
