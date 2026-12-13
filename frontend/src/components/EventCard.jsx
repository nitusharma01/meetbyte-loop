import "../css/EventCard.css";
import { Link } from "react-router-dom";

function EventCard({ event }) {
  const formattedDate = new Date(event.date_time).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  return (
    <div className="event-card">
      <div className="event-card-category">
        {event.category}
      </div>

      <div className="event-card-content">
        <h3>{event.name}</h3>

        <p>📅 {formattedDate}</p>
        <p>📍 {event.venue}</p>
        <p>🎟️ {event.available_seats} seats available</p>

        <div className="event-card-bottom">
          <h3>
            {event.ticket_price === 0
              ? "Free"
              : `₹${event.ticket_price}`}
          </h3>

          <Link to={`/events/${event.id}`} className="details-btn">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EventCard;