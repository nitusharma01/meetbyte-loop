import "../css/AdminEvents.css";
import { useEffect, useState } from "react";
import api from "../services/api";

function AdminEvents({ onStatsChange }) {
  const [events, setEvents] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const initialForm = {
    event_code: "",
    name: "",
    venue: "",
    category: "",
    date_time: "",
    ticket_price: "",
    available_seats: "",
  };

  const [formData, setFormData] = useState(initialForm);

  async function fetchEvents() {
    try {
      const response = await api.get("/events/");
      setEvents(response.data);
    } catch (error) {
      console.error("Unable to fetch events", error);
    }
  }

  useEffect(() => {
    fetchEvents();
  }, []);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleEdit(event) {
    setEditingId(event.id);

    setFormData({
      event_code: event.event_code,
      name: event.name,
      venue: event.venue,
      category: event.category,
      date_time: event.date_time.slice(0, 16),
      ticket_price: event.ticket_price,
      available_seats: event.available_seats,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setFormData(initialForm);
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      name: formData.name,
      venue: formData.venue,
      category: formData.category,
      date_time: new Date(formData.date_time).toISOString(),
      ticket_price: Number(formData.ticket_price),
      available_seats: Number(formData.available_seats),
    };

    try {
      if (editingId) {
        const response = await api.put(
          `/events/${editingId}`,
          payload
        );

        alert(response.data.message || "Event updated successfully");
      } else {
        const response = await api.post("/events/", {
          ...payload,
          event_code: formData.event_code,
        });

        alert(response.data.message);
      }

      resetForm();
      await fetchEvents();
await onStatsChange();

    } catch (error) {
      alert(error.response?.data?.detail || "Unable to save event");
    }
  }

  async function handleDelete(eventId) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this event?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/events/${eventId}`);

    alert("Event deleted successfully!");

    await fetchEvents();
await onStatsChange();
  } catch (error) {
    alert(error.response?.data?.detail || "Unable to delete event");
  }
}

  return (
    <div className="admin-events">

      <h2>{editingId ? "Edit Event" : "Add New Event"}</h2>

      <form onSubmit={handleSubmit} className="event-form">

        {!editingId && (
          <input
            name="event_code"
            placeholder="Event Code"
            value={formData.event_code}
            onChange={handleChange}
            required
          />
        )}

        <input
          name="name"
          placeholder="Event Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          name="venue"
          placeholder="Venue"
          value={formData.venue}
          onChange={handleChange}
          required
        />

        <input
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <input
          type="datetime-local"
          name="date_time"
          value={formData.date_time}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="ticket_price"
          placeholder="Ticket Price"
          value={formData.ticket_price}
          onChange={handleChange}
          min="0"
          required
        />

        <input
          type="number"
          name="available_seats"
          placeholder="Available Seats"
          value={formData.available_seats}
          onChange={handleChange}
          min="0"
          required
        />

        <button type="submit">
          {editingId ? "Update Event" : "Create Event"}
        </button>

        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}

      </form>

      <h2>All Events</h2>

      <div className="events-grid">

        {events.map((event) => (
          <div className="admin-event-card" key={event.id}>

            <h3>{event.name}</h3>

            <p>Venue: {event.venue}</p>
            <p>Category: {event.category}</p>
            <p>Date: {new Date(event.date_time).toLocaleString()}</p>
            <p>Price: ₹{event.ticket_price}</p>
            <p>Available Seats: {event.available_seats}</p>

            <button onClick={() => handleEdit(event)}>
              Edit
            </button>

            <button onClick={() => handleDelete(event.id)}>
  Delete
</button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default AdminEvents;
