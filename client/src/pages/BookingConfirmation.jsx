import { useLocation, useNavigate } from "react-router-dom";

function BookingConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state?.booking;

  if (!booking) {
    return (
      <div className="confirmation-page">
        <div className="confirmation-card">
          <div className="confirmation-icon error">
            !
          </div>

          <h1>Booking Not Found</h1>

          <p>
            We couldn't find the booking details.
          </p>

          <button
            className="confirmation-button"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="confirmation-page">

      {/* Success Header */}

      <div className="confirmation-success">

        <div className="success-icon">
          ✓
        </div>

        <span className="confirmation-label">
          BOOKING SUCCESSFUL
        </span>

        <h1>
          Booking Confirmed!
        </h1>

        <p>
          Your service request has been successfully
          submitted.
        </p>

      </div>


      {/* Main Card */}

      <div className="confirmation-layout">

        {/* Booking Details */}

        <div className="confirmation-details-card">

          <div className="confirmation-card-header">

            <div>
              <h2>Booking Details</h2>

              <p>
                Please keep these details for reference.
              </p>
            </div>

            <span className="booking-status">
              {booking.status || "Pending"}
            </span>

          </div>


          {/* Service */}

          <div className="confirmed-service">

            <div className="confirmed-service-icon">
              {booking.service === "AC Service"
                ? "❄️"
                : booking.service === "Cleaning"
                ? "🧹"
                : booking.service === "Electrical"
                ? "⚡"
                : "🔧"}
            </div>

            <div>
              <span>Service booked</span>

              <h3>
                {booking.service}
              </h3>
            </div>

          </div>


          {/* Information */}

          <div className="confirmation-info-grid">

            <div className="confirmation-info">

              <span>👤 Customer</span>

              <strong>
                {booking.name}
              </strong>

            </div>


            <div className="confirmation-info">

              <span>📞 Phone</span>

              <strong>
                {booking.phone}
              </strong>

            </div>


            <div className="confirmation-info full">

              <span>📍 Service Address</span>

              <strong>
                {booking.address}
              </strong>

            </div>


            <div className="confirmation-info">

              <span>📅 Service Date</span>

              <strong>
                {booking.date}
              </strong>

            </div>


            <div className="confirmation-info">

              <span>🕐 Preferred Time</span>

              <strong>
                {booking.time}
              </strong>

            </div>


            <div className="confirmation-info full">

              <span>📝 Problem Description</span>

              <strong>
                {booking.description ||
                  "No description provided"}
              </strong>

            </div>

          </div>


          {/* Provider */}

          <div className="provider-info">

            <div className="provider-avatar">
              👨‍🔧
            </div>

            <div>

              <span>Service Provider</span>

              <strong>
                {booking.provider?.name ||
                  "Provider will be assigned"}
              </strong>

              <p>
                {booking.provider
                  ? "Your service provider has been assigned."
                  : "A trusted professional will be assigned soon."}
              </p>

            </div>

          </div>

        </div>


        {/* Right Side */}

        <div className="confirmation-side">

          {/* Next Steps */}

          <div className="next-steps-card">

            <h3>
              What happens next?
            </h3>

            <div className="step-item">

              <div className="step-circle">
                1
              </div>

              <div>
                <strong>
                  Booking received
                </strong>

                <p>
                  Your service request has been received.
                </p>
              </div>

            </div>


            <div className="step-item">

              <div className="step-circle">
                2
              </div>

              <div>
                <strong>
                  Provider confirmation
                </strong>

                <p>
                  A service professional will be assigned.
                </p>
              </div>

            </div>


            <div className="step-item">

              <div className="step-circle">
                3
              </div>

              <div>
                <strong>
                  Service at your doorstep
                </strong>

                <p>
                  Your professional will visit at the
                  scheduled time.
                </p>
              </div>

            </div>

          </div>


          {/* Help */}

          <div className="confirmation-help">

            <div className="help-icon">
              ?
            </div>

            <div>

              <h3>
                Need help?
              </h3>

              <p>
                You can track your booking from
                My Bookings.
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* Buttons */}

      <div className="confirmation-actions">

        <button
          className="primary-confirmation-button"
          onClick={() => navigate("/my-bookings")}
        >
          View My Bookings
          <span>→</span>
        </button>

        <button
          className="secondary-confirmation-button"
          onClick={() => navigate("/services")}
        >
          Book Another Service
        </button>

        <button
          className="home-confirmation-button"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>

      </div>

    </div>
  );
}

export default BookingConfirmation;