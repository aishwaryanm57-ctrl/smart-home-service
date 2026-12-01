import { useEffect, useState } from "react";

function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [providers, setProviders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  // ==========================================
  // FETCH BOOKINGS
  // ==========================================

  const fetchBookings = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/bookings",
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
      console.error(error);
      setError("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // FETCH PROVIDERS
  // ==========================================

  const fetchProviders = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/bookings/providers",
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
        console.error(
          data.message || "Failed to load providers"
        );
        return;
      }

      setProviders(data.providers || []);

    } catch (error) {
      console.error("Provider fetch error:", error);
    }
  };

  // ==========================================
  // LOAD DATA
  // ==========================================

  useEffect(() => {
    if (!token) {
      setError("Please login as admin.");
      setLoading(false);
      return;
    }

    fetchBookings();
    fetchProviders();
  }, []);

  // ==========================================
  // UPDATE STATUS
  // ==========================================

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
          booking._id === id
            ? data.booking
            : booking
        )
      );

    } catch (error) {
      console.error(error);
      alert("Unable to connect to server");
    }
  };

  // ==========================================
  // ASSIGN PROVIDER
  // ==========================================

  const assignProvider = async (
    bookingId,
    providerId
  ) => {
    if (!providerId) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/${bookingId}/assign-provider`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            providerId,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Failed to assign provider"
        );
        return;
      }

      setBookings((currentBookings) =>
        currentBookings.map((booking) =>
          booking._id === bookingId
            ? data.booking
            : booking
        )
      );

      alert("Provider assigned successfully!");

    } catch (error) {
      console.error(error);
      alert("Unable to connect to server");
    }
  };

  // ==========================================
  // STATISTICS
  // ==========================================

  const totalBookings = bookings.length;

  const pendingBookings = bookings.filter(
    (booking) =>
      (booking.status || "Pending") === "Pending"
  ).length;

  const confirmedBookings = bookings.filter(
    (booking) =>
      booking.status === "Confirmed"
  ).length;

  const completedBookings = bookings.filter(
    (booking) =>
      booking.status === "Completed"
  ).length;

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="admin-page">

      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>

          <p>
            Manage customer service bookings
          </p>
        </div>
      </div>

      {/* STATISTICS */}

      {!loading && !error && (
        <div className="admin-stats">

          <div className="admin-stat-card">
            <h3>Total Bookings</h3>
            <strong>{totalBookings}</strong>
          </div>

          <div className="admin-stat-card">
            <h3>Pending</h3>
            <strong>{pendingBookings}</strong>
          </div>

          <div className="admin-stat-card">
            <h3>Confirmed</h3>
            <strong>{confirmedBookings}</strong>
          </div>

          <div className="admin-stat-card">
            <h3>Completed</h3>
            <strong>{completedBookings}</strong>
          </div>

        </div>
      )}

      {/* LOADING */}

      {loading && (
        <div className="admin-empty">
          <h3>Loading bookings...</h3>
          <p>Please wait.</p>
        </div>
      )}

      {/* ERROR */}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {/* NO BOOKINGS */}

      {!loading &&
        !error &&
        bookings.length === 0 && (
          <div className="admin-empty">
            <h3>No bookings available</h3>
            <p>
              Customer bookings will appear here.
            </p>
          </div>
        )}

      {/* BOOKINGS */}

      {!loading &&
        !error &&
        bookings.length > 0 && (

          <div className="admin-bookings">

            {bookings.map((booking) => {

              const currentStatus =
                booking.status || "Pending";

              return (
                <div
                  className="admin-booking-card"
                  key={booking._id}
                >

                  {/* HEADER */}

                  <div className="admin-booking-top">

                    <h2>
                      🔧 {booking.service}
                    </h2>

                    <span className="admin-status">
                      {currentStatus}
                    </span>

                  </div>

                  {/* CUSTOMER DETAILS */}

                  <div className="admin-booking-details">

                    <div className="admin-detail">
                      <strong>
                        Customer:
                      </strong>{" "}
                      {booking.name}
                    </div>

                    <div className="admin-detail">
                      <strong>
                        Phone:
                      </strong>{" "}
                      {booking.phone}
                    </div>

                    <div className="admin-detail">
                      <strong>
                        Address:
                      </strong>{" "}
                      {booking.address}
                    </div>

                    <div className="admin-detail">
                      <strong>
                        Date:
                      </strong>{" "}
                      {booking.date}
                    </div>

                    <div className="admin-detail">
                      <strong>
                        Time:
                      </strong>{" "}
                      {booking.time}
                    </div>

                  </div>

                  {/* PROBLEM */}

                  <div className="admin-problem">

                    <strong>
                      Problem Description
                    </strong>

                    <br />

                    {booking.description ||
                      "No description provided"}

                  </div>

                  {/* PROVIDER */}

                  <div className="provider-assignment">

                    <h3>
                      Assign Service Provider
                    </h3>

                    {booking.provider ? (

                      <p>
                        <strong>
                          Assigned Provider:
                        </strong>{" "}

                        {booking.provider.name}

                      </p>

                    ) : (

                      <p>
                        No provider assigned yet.
                      </p>

                    )}

                    <select
                      defaultValue={
                        booking.provider?._id || ""
                      }
                      onChange={(e) =>
                        assignProvider(
                          booking._id,
                          e.target.value
                        )
                      }
                    >

                      <option value="">
                        Select Provider
                      </option>

                      {providers.map(
                        (provider) => (

                          <option
                            key={provider._id}
                            value={provider._id}
                          >
                            {provider.name}
                          </option>

                        )
                      )}

                    </select>

                  </div>

                  {/* ACTIONS */}

                  <div className="admin-actions">

                    <button
                      className="admin-confirm"
                      onClick={() =>
                        updateStatus(
                          booking._id,
                          "Confirmed"
                        )
                      }
                    >
                      Confirm
                    </button>

                    <button
                      className="admin-complete"
                      onClick={() =>
                        updateStatus(
                          booking._id,
                          "Completed"
                        )
                      }
                    >
                      Complete
                    </button>

                    <button
                      className="admin-cancel"
                      onClick={() =>
                        updateStatus(
                          booking._id,
                          "Cancelled"
                        )
                      }
                    >
                      Cancel
                    </button>

                  </div>

                </div>
              );
            })}

          </div>
        )}

    </div>
  );
}

export default AdminDashboard;