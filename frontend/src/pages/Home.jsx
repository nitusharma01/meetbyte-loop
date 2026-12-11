import { Link } from "react-router-dom";
import Categories from "../components/Categories";
import EventCard from "../components/EventCard";
import events from "../data/events";
import "./Home.css";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            TECHNOLOGY • LEARNING • COMMUNITY
          </span>

          <h1>
            Discover Events.
            <br />
            Connect with <span>Developers.</span>
          </h1>

          <p className="tagline">Discover. Connect. Grow.</p>

          <p className="hero-description">
            Explore workshops, tech meetups and learning experiences.
            Connect with developers and grow your skills.
          </p>

          <Link to="/events" className="explore-btn">
            Explore Events →
          </Link>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <span>🚀</span>
            <h2>Learn Something New</h2>
            <p>Your next opportunity starts here.</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <Categories />

      {/* Featured Events */}
      <section className="featured-section">
        <div className="featured-heading">
          <div>
            <span>DISCOVER OPPORTUNITIES</span>
            <h2>Featured Events</h2>
            <p>Explore our latest technology and learning events.</p>
          </div>

          <Link to="/events" className="view-all-btn">
            View All Events →
          </Link>
        </div>

        <div className="events-grid">
          {events.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;