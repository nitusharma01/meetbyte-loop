import "../css/Booking.css";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [tickets, setTickets] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    async function fetchEvent() {
      try {
        const response = await api.get(`/events/${id}`);
        setEvent(response.data);
      } catch (err) {
        setError("Unable to load event details.");
      } finally {
        setLoading(false);
      }
    }

    fetchEvent();
  }, [id]);

  async function handleBooking() {
    try {
      setBooking(true);
      setError("");

      const response = await api.post("/bookings/", {
        event_id: Number(id),
        tickets: Number(tickets),
      });

      alert("Booking confirmed successfully!");
      navigate("/my-bookings");
    } catch (err) {
      setError(
        err.response?.data?.detail || "Booking failed. Please try again."
      );
    } finally {
      setBooking(false);
    }
  }

  if (loading) return <h2>Loading...</h2>;
  if (error && !event) return <h2>{error}</h2>;
  if (!event) return <h2>Event not found.</h2>;

  
  const isExpired = new Date(event.date_time) <= new Date();
  const totalPrice = event.ticket_price * tickets;

  return (
    <div className="booking-page">
      <h1>Book Your Tickets</h1>

      {isExpired && (
  <p className="expired-message">
    This event has expired. Booking is closed.
  </p>
)}
      <p>Venue: {event.venue}</p>
      <p>Available Seats: {event.available_seats}</p>
      <p>
        Ticket Price:{" "}
        {event.ticket_price === 0 ? "Free" : `₹${event.ticket_price}`}
      </p>

      <label>Select Tickets:</label>

      <input
        type="number"
        min="1"
        max={event.available_seats}
        value={tickets}
        onChange={(e) => setTickets(Number(e.target.value))}
      />

      <h3>Total: ₹{totalPrice}</h3>

      {error && <p>{error}</p>}

      <button
        onClick={handleBooking}
        disabled={
          isExpired ||
          booking ||
          tickets < 1 ||
          tickets > event.available_seats ||
          event.available_seats === 0
        }
      >
        {booking ? "Booking..." : "Confirm Booking"}
      </button>
    </div>
  );
}

export default Booking;