import "../css/EventDetails.css";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEvent() {
      try {
        const response = await api.get(`/events/${id}`);
        setEvent(response.data);
      } catch (err) {
        setError(
          err.response?.data?.detail || "Unable to load event details."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchEvent();
  }, [id]);

  if (loading) {
    return <h2>Loading event details...</h2>;
  }

  if (error) {
    return <h2 className="event-not-found">{error}</h2>;
  }

  const formattedDate = new Date(event.date_time).toLocaleString("en-IN", {
    dateStyle: "long",
    timeStyle: "short",
  });

  return (
    <section className="event-details-page">
      <div className="event-details-card">
        <span className="detail-category">{event.category}</span>

        <h1>{event.name}</h1>

        <div className="event-info">
          <p>📅 <strong>Date & Time:</strong> {formattedDate}</p>
          <p>📍 <strong>Venue:</strong> {event.venue}</p>
          <p>🎟️ <strong>Available Seats:</strong> {event.available_seats}</p>
        </div>

        <div className="event-booking-area">
          <h2>
            {event.ticket_price === 0
              ? "Free"
              : `₹${event.ticket_price}`}
          </h2>

          <Link
            to={`/events/${event.id}/book`}
            className="book-now-btn"
          >
            Book Now
          </Link>
        </div>
      </div>
    </section>
  );
}

export default EventDetails;