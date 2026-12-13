import "../css/Events.css";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import EventCard from "../components/EventCard";
import api from "../services/api";

function Events() {
  const [search, setSearch] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "";

  // Fetch events from backend
  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await api.get("/events/");
        setEvents(response.data);
      } catch (err) {
        setError("Unable to load events. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  const categories = [
    ...new Set(events.map((event) => event.category)),
  ];

  // Search and category filtering
  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.name.toLowerCase().includes(search.toLowerCase()) ||
      event.venue.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      !selectedCategory || event.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="events-page">
      <div className="events-header">
        <h1>Explore Events</h1>
        <p>Discover workshops, meetups and technology events.</p>
      </div>

      <div className="events-filters">
        <input
          type="text"
          placeholder="Search by event name or venue..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(e) => {
            const category = e.target.value;

            setSearchParams(
              category ? { category } : {}
            );
          }}
        >
          <option value="">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="events-grid">
        {loading ? (
          <p>Loading events...</p>
        ) : error ? (
          <p className="no-events">{error}</p>
        ) : filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))
        ) : (
          <p className="no-events">No events found.</p>
        )}
      </div>
    </section>
  );
}

export default Events;