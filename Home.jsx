import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        fontFamily: "Segoe UI, sans-serif",
        backgroundColor: "#f5f6f8",
        minHeight: "100vh",
        color: "#333",
      }}
    >
      {/* Navbar */}
      <nav
        className="navbar navbar-expand-lg"
        style={{ backgroundColor: "#ffffff", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}
      >
        <div className="container d-flex justify-content-between align-items-center">
          <h3 className="fw-bold m-0" style={{ color: "#1a1a1a" }}>
            EmployeePortal
          </h3>
          <div>
            <Link
              to="/login"
              className="btn btn-outline-secondary rounded-pill px-4 me-2"
            >
              Login
            </Link>
            <Link to="/register" className="btn btn-dark rounded-pill px-4">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="d-flex flex-column justify-content-center align-items-center text-center"
        style={{ padding: "100px 20px" }}
      >
        <h1 className="fw-bold mb-3" style={{ fontSize: "2.5rem" }}>
          Employee Management System
        </h1>
        <p
          className="mb-4"
          style={{ maxWidth: "600px", color: "#555", lineHeight: "1.6", fontSize: "1.1rem" }}
        >
          Efficiently manage employee data with a clean, intuitive, and professional system.
        </p>
        <div className="d-flex gap-3 justify-content-center">
          <Link
            to="/login"
            className="btn btn-outline-dark rounded-pill px-4 py-2"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="btn btn-dark rounded-pill px-4 py-2"
          >
            Register
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="container py-5">
        <h2 className="text-center fw-bold mb-4">About EmployeePortal</h2>
        <p className="text-center text-muted" style={{ maxWidth: "700px", margin: "0 auto" }}>
          EmployeePortal is designed to streamline workforce management. Easily register employees, track performance, and securely manage sensitive information. Our goal is to simplify HR operations while ensuring data security and accessibility.
        </p>
      </section>

      {/* Features Section */}
      <section className="container py-5">
        <h2 className="text-center fw-bold mb-5">Key Features</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div
              className="card p-4 h-100"
              style={{ border: "1px solid #e0e0e0", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
            >
              <h5 className="fw-bold mb-3">Secure Data</h5>
              <p style={{ color: "#555" }}>
                Employee information is stored securely with strict access controls and encryption.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div
              className="card p-4 h-100"
              style={{ border: "1px solid #e0e0e0", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
            >
              <h5 className="fw-bold mb-3">Intuitive Interface</h5>
              <p style={{ color: "#555" }}>
                Navigate and manage employee data effortlessly with a clean, user-friendly interface.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div
              className="card p-4 h-100"
              style={{ border: "1px solid #e0e0e0", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
            >
              <h5 className="fw-bold mb-3">Real-Time Operations</h5>
              <p style={{ color: "#555" }}>
                Access employee records instantly and perform operations efficiently without delays.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container py-5 bg-white">
        <h2 className="text-center fw-bold mb-4">Why Choose EmployeePortal?</h2>
        <ul style={{ maxWidth: "700px", margin: "0 auto", color: "#555", fontSize: "1rem", lineHeight: "1.6" }}>
          <li>Streamlines HR processes and reduces manual workload.</li>
          <li>Maintains accurate, up-to-date employee records.</li>
          <li>Ensures high-level security and privacy.</li>
          <li>Easy onboarding and seamless data management.</li>
        </ul>
      </section>

      {/* Testimonials Section */}
      <section className="container py-5">
        <h2 className="text-center fw-bold mb-5">What Our Users Say</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card p-4 h-100" style={{ borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <p style={{ color: "#555" }}>
                "EmployeePortal has transformed how we manage employee data. Everything is smooth and intuitive."
              </p>
              <h6 className="fw-bold mt-3 mb-0">– Jane Doe, HR Manager</h6>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 h-100" style={{ borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <p style={{ color: "#555" }}>
                "The system is fast, secure, and easy to use. Our HR team loves it!"
              </p>
              <h6 className="fw-bold mt-3 mb-0">– John Smith, Operations</h6>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 h-100" style={{ borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <p style={{ color: "#555" }}>
                "A very professional platform that helps us keep employee records organized and secure."
              </p>
              <h6 className="fw-bold mt-3 mb-0">– Sarah Lee, Admin</h6>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="text-center py-5" style={{ backgroundColor: "#f5f6f8" }}>
        <h3 className="fw-bold mb-3">Ready to get started?</h3>
        <p style={{ color: "#555", maxWidth: "600px", margin: "0 auto", lineHeight: "1.6" }}>
          Join hundreds of organizations managing their workforce efficiently and securely with EmployeePortal.
        </p>
        <div className="mt-4">
          <Link to="/register" className="btn btn-dark rounded-pill px-4 py-2 me-3">Sign Up</Link>
          <Link to="/login" className="btn btn-outline-dark rounded-pill px-4 py-2">Login</Link>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="text-center py-3 mt-auto"
        style={{ color: "#777", fontSize: "0.9rem", backgroundColor: "#ffffff", borderTop: "1px solid #e0e0e0" }}
      >
        © {new Date().getFullYear()} EmployeePortal — Minimal & Professional Design
      </footer>
    </div>
  );
}

export default Home;
