import "../css/MyBookings.css";
import { useState, useEffect } from "react";
import api from "../services/api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBookings();
  }, []);

  async function fetchBookings() {
    try {
      const response = await api.get("/bookings/");
      setBookings(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to load bookings."
      );
    } finally {
      setLoading(false);
    }
  }
  async function handleCancel(bookingId) {
  const confirmCancel = window.confirm(
    "Are you sure you want to cancel this booking?"
  );

  if (!confirmCancel) return;

  try {
    await api.delete(`/bookings/${bookingId}`);
    alert("Booking cancelled successfully!");
    fetchBookings();
  } catch (err) {
    alert(
      err.response?.data?.detail || "Unable to cancel booking."
    );
  }
}
  

  if (loading) return <h2>Loading bookings...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div className="my-bookings-page">
      <h1>My Bookings</h1>

      {bookings.length === 0 ? (
        <p>You haven't booked any events yet.</p>
      ) : (
        bookings.map((booking) => (
          <div key={booking.id} className="booking-card">
            <h2>{booking.event_name}</h2>

            <p>Category: {booking.category}</p>
            <p>Venue: {booking.venue}</p>
            <p>
              Date:{" "}
              {new Date(booking.date_time).toLocaleString("en-IN")}
            </p>
            <p>Tickets: {booking.tickets}</p>
            <p>Total: ₹{booking.total_price}</p>
            <p>Status: {booking.status}</p>
            <button
  className="cancel-booking-btn"
  onClick={() => handleCancel(booking.id)}
  disabled={booking.status === "cancelled"}
>
  {booking.status === "cancelled" ? "Cancelled" : "Cancel Booking"}
</button>
          </div>
        ))
      )}
    </div>
  );
}

export default MyBookings;