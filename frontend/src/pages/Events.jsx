import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import EventCard from "../components/EventCard";
import events from "../data/events";
import "./Events.css";

function Events() {
  const [search, setSearch] = useState("");
  const [searchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "";

  const categories = [...new Set(events.map((event) => event.category))];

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
            window.history.replaceState(
              {},
              "",
              category
                ? `/events?category=${encodeURIComponent(category)}`
                : "/events"
            );
            window.dispatchEvent(new PopStateEvent("popstate"));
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
        {filteredEvents.length > 0 ? (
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