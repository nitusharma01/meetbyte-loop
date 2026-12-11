import { useParams, Link } from "react-router-dom";
import events from "../data/events";
import "./EventDetails.css";

function EventDetails() {
  const { id } = useParams();

  const event = events.find((item) => item.id === Number(id));

  if (!event) {
    return <h2 className="event-not-found">Event not found!</h2>;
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