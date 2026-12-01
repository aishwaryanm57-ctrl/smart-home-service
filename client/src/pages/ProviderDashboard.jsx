import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ProviderDashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      if (!token) {
        setError("Please login again.");
        setLoading(false);
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/bookings/provider",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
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
      console.error("Provider dashboard error:", error);
      setError("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/${id}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to update status");
        return;
      }

      setBookings((currentBookings) =>
        currentBookings.map((booking) =>
          booking._id === id ? data.booking : booking
        )
      );

    } catch (error) {
      console.error("Status update error:", error);
      alert("Unable to connect to server");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1>Provider Dashboard</h1>

        <p className="auth-subtitle">
          Manage your assigned service bookings
        </p>

        <p>
          Welcome,{" "}
          <strong>
            {user?.name || "Provider"}
          </strong>
        </p>

        {loading && (
          <p>Loading bookings...</p>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!loading &&
          !error &&
          bookings.length === 0 && (
            <p>
              No bookings assigned to you yet.
            </p>
          )}

        {bookings.map((booking) => (
          <div
            className="booking-card"
            key={booking._id}
          >

            <h2>{booking.service}</h2>

            <p>
              <strong>Customer:</strong>{" "}
              {booking.name}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {booking.phone}
            </p>

            <p>
              <strong>Address:</strong>{" "}
              {booking.address}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {booking.date}
            </p>

            <p>
              <strong>Time:</strong>{" "}
              {booking.time}
            </p>

            <p>
              <strong>Problem:</strong>{" "}
              {booking.description || "Not provided"}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {booking.status || "Pending"}
            </p>

            {booking.status === "Confirmed" && (
              <button
                onClick={() =>
                  updateStatus(
                    booking._id,
                    "In Progress"
                  )
                }
              >
                Start Service
              </button>
            )}

            {booking.status === "In Progress" && (
              <button
                onClick={() =>
                  updateStatus(
                    booking._id,
                    "Completed"
                  )
                }
              >
                Complete Service
              </button>
            )}

          </div>
        ))}

        <br />

        <button onClick={() => navigate("/")}>
          Back to Home
        </button>

      </div>
    </div>
  );
}

export default ProviderDashboard;