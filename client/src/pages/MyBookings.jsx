import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      if (!token) {
        setError("Please login to view your bookings.");
        setLoading(false);
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/bookings/my-bookings",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to load bookings");
        return;
      }

      setBookings(data.bookings || []);

    } catch (error) {
      console.error("My bookings error:", error);
      setError("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const getIcon = (service) => {
    if (service === "AC Service") return "❄️";
    if (service === "Cleaning") return "🧹";
    if (service === "Electrical") return "⚡";
    if (service === "Appliance Repair") return "🪛";
    if (service === "Home Repair") return "🏠";

    return "🔧";
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Confirmed":
        return "status-confirmed";

      case "In Progress":
        return "status-progress";

      case "Completed":
        return "status-completed";

      case "Cancelled":
        return "status-cancelled";

      default:
        return "status-pending";
    }
  };

  const getStatusText = (status) => {
    if (status === "In Progress") {
      return "Service in Progress";
    }

    if (status === "Completed") {
      return "Completed";
    }

    if (status === "Cancelled") {
      return "Cancelled";
    }

    if (status === "Confirmed") {
      return "Confirmed";
    }

    return "Waiting for confirmation";
  };

  return (
    <div className="my-bookings-page">

      {/* ================= HEADER ================= */}

      <section className="my-bookings-header">

        <div>
          <span className="booking-page-label">
            SMARTSERVE
          </span>

          <h1>My Bookings</h1>

          <p>
            Track and manage your home service bookings.
          </p>
        </div>

        <button
          className="new-booking-button"
          onClick={() => navigate("/services")}
        >
          + Book a Service
        </button>

      </section>


      {/* ================= CONTENT ================= */}

      <section className="my-bookings-content">

        {/* Loading */}

        {loading && (
          <div className="bookings-loading">

            <div className="loading-spinner"></div>

            <h3>Loading your bookings...</h3>

            <p>
              Please wait while we retrieve your services.
            </p>

          </div>
        )}


        {/* Error */}

        {!loading && error && (
          <div className="bookings-error">

            <div className="error-icon">
              !
            </div>

            <h3>Unable to load bookings</h3>

            <p>{error}</p>

            <button
              onClick={fetchBookings}
              className="retry-button"
            >
              Try Again
            </button>

          </div>
        )}


        {/* Empty */}

        {!loading &&
          !error &&
          bookings.length === 0 && (

            <div className="empty-bookings">

              <div className="empty-icon">
                📋
              </div>

              <h2>No bookings yet</h2>

              <p>
                You haven't booked any home services yet.
                <br />
                Find a service and book a professional today.
              </p>

              <button
                onClick={() => navigate("/services")}
                className="empty-book-button"
              >
                Explore Services →
              </button>

            </div>
          )}


        {/* Booking list */}

        {!loading &&
          !error &&
          bookings.length > 0 && (

            <div className="bookings-list">

              {bookings.map((booking) => (

                <div
                  className="customer-booking-card"
                  key={booking._id}
                >

                  {/* Card Header */}

                  <div className="customer-booking-header">

                    <div className="customer-service-title">

                      <div className="customer-service-icon">
                        {getIcon(booking.service)}
                      </div>

                      <div>

                        <span>
                          Home Service
                        </span>

                        <h2>
                          {booking.service}
                        </h2>

                      </div>

                    </div>


                    <span
                      className={`customer-status ${getStatusClass(
                        booking.status
                      )}`}
                    >
                      {getStatusText(
                        booking.status || "Pending"
                      )}
                    </span>

                  </div>


                  {/* Booking Details */}

                  <div className="customer-booking-details">

                    <div className="customer-detail">

                      <span>
                        📅 Date
                      </span>

                      <strong>
                        {booking.date}
                      </strong>

                    </div>


                    <div className="customer-detail">

                      <span>
                        🕐 Time
                      </span>

                      <strong>
                        {booking.time}
                      </strong>

                    </div>


                    <div className="customer-detail">

                      <span>
                        📍 Address
                      </span>

                      <strong>
                        {booking.address}
                      </strong>

                    </div>

                  </div>


                  {/* Problem */}

                  <div className="customer-problem">

                    <span>
                      Problem Description
                    </span>

                    <p>
                      {booking.description ||
                        "No description provided"}
                    </p>

                  </div>


                  {/* Provider */}

                  <div className="customer-provider">

                    <div className="provider-small-avatar">
                      👨‍🔧
                    </div>

                    <div className="provider-details">

                      <span>
                        Service Provider
                      </span>

                      <strong>
                        {booking.provider?.name ||
                          "Provider not assigned yet"}
                      </strong>

                      <p>
                        {booking.provider
                          ? booking.provider.phone ||
                            "Professional assigned"
                          : "A trusted professional will be assigned soon."}
                      </p>

                    </div>

                  </div>


                  {/* Progress */}

                  {booking.status !== "Cancelled" && (

                    <div className="booking-progress">

                      <div
                        className={
                          booking.status === "Pending"
                            ? "progress-step active"
                            : "progress-step completed"
                        }
                      >
                        <span>1</span>
                        <p>Booked</p>
                      </div>


                      <div
                        className={
                          booking.status === "Confirmed" ||
                          booking.status === "In Progress" ||
                          booking.status === "Completed"
                            ? "progress-step completed"
                            : "progress-step"
                        }
                      >
                        <span>2</span>
                        <p>Confirmed</p>
                      </div>


                      <div
                        className={
                          booking.status === "In Progress" ||
                          booking.status === "Completed"
                            ? "progress-step completed"
                            : "progress-step"
                        }
                      >
                        <span>3</span>
                        <p>In Progress</p>
                      </div>


                      <div
                        className={
                          booking.status === "Completed"
                            ? "progress-step completed"
                            : "progress-step"
                        }
                      >
                        <span>4</span>
                        <p>Completed</p>
                      </div>

                    </div>

                  )}


                  {/* Cancelled */}

                  {booking.status === "Cancelled" && (

                    <div className="cancelled-message">

                      <span>✕</span>

                      <div>
                        <strong>
                          Booking Cancelled
                        </strong>

                        <p>
                          This service booking has been
                          cancelled.
                        </p>
                      </div>

                    </div>

                  )}

                </div>

              ))}

            </div>
          )}

      </section>

    </div>
  );
}

export default MyBookings;