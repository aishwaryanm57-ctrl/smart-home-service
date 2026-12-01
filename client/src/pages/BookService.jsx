import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function BookService() {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedService = location.state?.service || "";

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    date: "",
    time: "",
    service: selectedService,
    description: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login as a customer before booking.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Booking failed");
        setLoading(false);
        return;
      }

      setMessage("Service booked successfully!");

      setTimeout(() => {
        navigate("/booking-confirmation", {
          state: {
            booking: data.booking,
          },
        });
      }, 800);

    } catch (error) {
      console.error("Booking error:", error);
      setError("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-page">

      {/* ================= HEADER ================= */}

      <div className="booking-header">

        <span className="booking-label">
          SMARTSERVE
        </span>

        <h1>Book a Service</h1>

        <p>
          Tell us what you need and we'll connect
          you with a trusted professional.
        </p>

      </div>


      {/* ================= MAIN CONTENT ================= */}

      <div className="booking-layout">

        {/* LEFT SIDE */}

        <div className="booking-form-card">

          <div className="form-card-title">

            <div>
              <h2>Service Details</h2>

              <p>
                Please provide your details below.
              </p>
            </div>

            <span className="step-number">
              01
            </span>

          </div>


          {/* Error */}

          {error && (
            <div className="booking-error">
              <span>⚠</span>
              {error}
            </div>
          )}


          {/* Success */}

          {message && (
            <div className="booking-success">
              <span>✓</span>
              {message}
            </div>
          )}


          <form onSubmit={handleSubmit}>

            {/* ================= CUSTOMER ================= */}

            <div className="form-section">

              <h3>Customer Information</h3>

              <div className="form-grid">

                <div className="form-group">

                  <label>
                    Full Name
                    <span>*</span>
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="form-group">

                  <label>
                    Phone Number
                    <span>*</span>
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>


              <div className="form-group">

                <label>
                  Service Address
                  <span>*</span>
                </label>

                <textarea
                  name="address"
                  placeholder="Enter your complete service address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  required
                />

              </div>

            </div>


            {/* ================= SERVICE ================= */}

            <div className="form-section">

              <h3>Service Information</h3>

              <div className="form-group">

                <label>
                  Select Service
                  <span>*</span>
                </label>

                <div className="service-selected">

                  <span className="selected-service-icon">
                    🔧
                  </span>

                  <input
                    type="text"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    placeholder="Select a service"
                    required
                  />

                </div>

              </div>


              <div className="form-group">

                <label>
                  Problem Description
                </label>

                <textarea
                  name="description"
                  placeholder="Describe the problem or service you need..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                />

                <small>
                  This helps the professional understand
                  what service you need.
                </small>

              </div>

            </div>


            {/* ================= SCHEDULE ================= */}

            <div className="form-section">

              <h3>Schedule Your Service</h3>

              <div className="form-grid">

                <div className="form-group">

                  <label>
                    Preferred Date
                    <span>*</span>
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={
                      new Date()
                        .toISOString()
                        .split("T")[0]
                    }
                    required
                  />

                </div>


                <div className="form-group">

                  <label>
                    Preferred Time
                    <span>*</span>
                  </label>

                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

              <div className="schedule-note">
                <span>💡</span>

                <p>
                  Please select a convenient time.
                  The assigned professional will
                  confirm the appointment.
                </p>

              </div>

            </div>


            {/* ================= BUTTON ================= */}

            <button
              type="submit"
              className="confirm-booking-button"
              disabled={loading}
            >

              {loading ? (
                <>
                  <span className="button-spinner"></span>
                  Booking...
                </>
              ) : (
                <>
                  Confirm Booking
                  <span>→</span>
                </>
              )}

            </button>

          </form>

        </div>


        {/* ================= RIGHT SUMMARY ================= */}

        <div className="booking-summary">

          <div className="summary-card">

            <div className="summary-icon">
              {formData.service === "AC Service"
                ? "❄️"
                : formData.service === "Cleaning"
                ? "🧹"
                : formData.service === "Electrical"
                ? "⚡"
                : "🔧"}
            </div>

            <h2>
              {formData.service || "Your Service"}
            </h2>

            <p>
              Professional home service
            </p>


            <div className="summary-divider"></div>


            <div className="summary-row">

              <span>📅 Date</span>

              <strong>
                {formData.date || "Not selected"}
              </strong>

            </div>


            <div className="summary-row">

              <span>🕐 Time</span>

              <strong>
                {formData.time || "Not selected"}
              </strong>

            </div>


            <div className="summary-row">

              <span>📍 Address</span>

              <strong>
                {formData.address
                  ? formData.address.length > 28
                    ? formData.address.substring(0, 28) + "..."
                    : formData.address
                  : "Not provided"}
              </strong>

            </div>

          </div>


          {/* TRUST CARD */}

          <div className="booking-trust-card">

            <h3>
              Why SmartServe?
            </h3>

            <div className="trust-line">
              <span>✓</span>
              <p>Verified professionals</p>
            </div>

            <div className="trust-line">
              <span>✓</span>
              <p>Convenient scheduling</p>
            </div>

            <div className="trust-line">
              <span>✓</span>
              <p>Reliable home service</p>
            </div>

            <div className="trust-line">
              <span>✓</span>
              <p>Easy booking management</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default BookService;