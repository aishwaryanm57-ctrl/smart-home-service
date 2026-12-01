import { Routes, Route, Link, useNavigate } from "react-router-dom";
import "./App.css";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Services from "./pages/Services";
import BookService from "./pages/BookService";
import BookingConfirmation from "./pages/BookingConfirmation";
import MyBookings from "./pages/MyBookings";
import AdminDashboard from "./pages/AdminDashboard";
import AdminRoute from "./pages/AdminRoute";
import ProviderDashboard from "./pages/ProviderDashboard";

function Home() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <Link to="/" className="logo">
          <span className="logo-icon">🔧</span>
          Smart<span>Serve</span>
        </Link>

        <div className="nav-links">

          <Link to="/">Home</Link>

          <Link to="/services">
            Services
          </Link>

          {user?.role === "customer" && (
            <Link to="/my-bookings">
              My Bookings
            </Link>
          )}

          {user?.role === "provider" && (
            <Link to="/provider">
              Provider Dashboard
            </Link>
          )}

          {user?.role === "admin" && (
            <Link to="/admin">
              Admin Dashboard
            </Link>
          )}

        </div>

        <div className="nav-account">

          {user ? (
            <>
              <span className="welcome-user">
                Hi, <strong>{user.name}</strong>
              </span>

              <button
                className="logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="login-link"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="signup-button"
              >
                Sign Up
              </Link>
            </>
          )}

        </div>

      </nav>


      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="hero-content">

          <div className="hero-badge">
            🏠 Trusted Home Services
          </div>

          <h1>
            Home services,
            <br />
            <span>made simple.</span>
          </h1>

          <p>
            Book trusted professionals for cleaning,
            plumbing, electrical, AC repair and more —
            right at your doorstep.
          </p>

          <div className="hero-buttons">

            <Link
              to="/services"
              className="primary-button"
            >
              Explore Services →
            </Link>

            {!user && (
              <Link
                to="/register"
                className="secondary-button"
              >
                Create Account
              </Link>
            )}

          </div>

          <div className="trust-row">

            <div>
              <strong>✓</strong>
              Verified Professionals
            </div>

            <div>
              <strong>✓</strong>
              Easy Booking
            </div>

            <div>
              <strong>✓</strong>
              Reliable Service
            </div>

          </div>

        </div>


        {/* Hero visual */}

        <div className="hero-visual">

          <div className="hero-card main-service-card">

            <div className="service-card-icon">
              🛠️
            </div>

            <div>
              <h3>Professional Service</h3>
              <p>
                Skilled experts at your doorstep
              </p>
            </div>

            <span className="verified-badge">
              ✓ Verified
            </span>

          </div>


          <div className="floating-card rating-card">

            <span className="rating-star">
              ★
            </span>

            <div>
              <strong>4.9/5</strong>
              <small>Customer Rating</small>
            </div>

          </div>


          <div className="floating-card booking-card">

            <span className="booking-check">
              ✓
            </span>

            <div>
              <strong>Booking Confirmed</strong>
              <small>Service scheduled</small>
            </div>

          </div>

        </div>

      </section>


      {/* ================= SERVICES ================= */}

      <section className="home-services">

        <div className="section-heading">

          <div>
            <span className="section-label">
              OUR SERVICES
            </span>

            <h2>
              Everything your home needs
            </h2>
          </div>

          <Link to="/services">
            View all services →
          </Link>

        </div>


        <div className="service-grid">

          <div className="service-tile">
            <div className="tile-icon plumbing">
              🔧
            </div>
            <h3>Plumbing</h3>
            <p>
              Repairs, leakage & installations
            </p>
            <Link
              to="/book-service"
              state={{ service: "Plumbing" }}
            >
              Book now →
            </Link>
          </div>


          <div className="service-tile">
            <div className="tile-icon ac">
              ❄️
            </div>
            <h3>AC Service</h3>
            <p>
              Repair, cleaning & maintenance
            </p>
            <Link
              to="/book-service"
              state={{ service: "AC Service" }}
            >
              Book now →
            </Link>
          </div>


          <div className="service-tile">
            <div className="tile-icon cleaning">
              🧹
            </div>
            <h3>Cleaning</h3>
            <p>
              Home & deep cleaning services
            </p>
            <Link
              to="/book-service"
              state={{ service: "Cleaning" }}
            >
              Book now →
            </Link>
          </div>


          <div className="service-tile">
            <div className="tile-icon electrical">
              ⚡
            </div>
            <h3>Electrical</h3>
            <p>
              Wiring, repairs & installations
            </p>
            <Link
              to="/book-service"
              state={{ service: "Electrical" }}
            >
              Book now →
            </Link>
          </div>

        </div>

      </section>


      {/* ================= HOW IT WORKS ================= */}

      <section className="how-section">

        <div className="section-heading centered">

          <span className="section-label">
            SIMPLE PROCESS
          </span>

          <h2>
            How SmartServe works
          </h2>

          <p>
            Getting professional help for your home
            takes only a few simple steps.
          </p>

        </div>


        <div className="steps">

          <div className="step">

            <div className="step-number">
              01
            </div>

            <div className="step-icon">
              🔍
            </div>

            <h3>
              Choose a service
            </h3>

            <p>
              Select the service you need
              from our wide range of options.
            </p>

          </div>


          <div className="step-line"></div>


          <div className="step">

            <div className="step-number">
              02
            </div>

            <div className="step-icon">
              📅
            </div>

            <h3>
              Schedule a visit
            </h3>

            <p>
              Choose your preferred date,
              time and service location.
            </p>

          </div>


          <div className="step-line"></div>


          <div className="step">

            <div className="step-number">
              03
            </div>

            <div className="step-icon">
              👨‍🔧
            </div>

            <h3>
              Get it done
            </h3>

            <p>
              A service professional arrives
              and takes care of the job.
            </p>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="cta-section">

        <div>

          <span>
            NEED HELP AT HOME?
          </span>

          <h2>
            Let us take care of it.
          </h2>

          <p>
            Book a trusted professional today.
          </p>

        </div>

        <Link
          to="/services"
          className="cta-button"
        >
          Book a Service →
        </Link>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div className="footer-logo">
          🔧 Smart<span>Serve</span>
        </div>

        <p>
          Reliable home services at your doorstep.
        </p>

        <div className="footer-links">

          <Link to="/">Home</Link>

          <Link to="/services">
            Services
          </Link>

          {user?.role === "customer" && (
            <Link to="/my-bookings">
              My Bookings
            </Link>
          )}

        </div>

        <div className="copyright">
          © 2026 SmartServe. All rights reserved.
        </div>

      </footer>

    </div>
  );
}


function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/services"
        element={<Services />}
      />

      <Route
        path="/book-service"
        element={<BookService />}
      />

      <Route
        path="/booking-confirmation"
        element={<BookingConfirmation />}
      />

      <Route
        path="/my-bookings"
        element={<MyBookings />}
      />

      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />

      <Route
        path="/provider"
        element={<ProviderDashboard />}
      />

    </Routes>
  );
}

export default App;