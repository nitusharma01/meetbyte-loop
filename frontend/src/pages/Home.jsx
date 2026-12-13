import "../css/Home.css";
import { Link } from "react-router-dom";
import Categories from "../components/Categories";
import EventCard from "../components/EventCard";
import events from "../data/events";

function Home() {
  return (
    <>
      {/* Premium Hero Section */}
      <section className="hero relative">
        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>

        <div className="hero-content">
          <span className="hero-tag">
            <span className="tag-dot"></span>
            TECHNOLOGY · LEARNING · COMMUNITY
          </span>

          <h1>
            Find Your Next
            <br />
            Tech <span>Experience.</span>
          </h1>

          <p className="tagline">
            Discover. Connect. Grow.
          </p>

          <p className="hero-description">
            Discover exciting workshops, hackathons and tech meetups.
            Connect with passionate developers and find opportunities
            to grow your skills.
          </p>

          <div className="hero-actions">
            <Link to="/events" className="explore-btn">
              Explore Events <span>↗</span>
            </Link>

            <Link to="/events" className="hero-secondary-btn">
              Discover Community
            </Link>
          </div>

          <div className="hero-note">
            <span>✦</span>
            Your next opportunity starts here.
          </div>
        </div>

        {/* Floating Event Visuals */}
        <div className="hero-visual">

          <div className="floating-event poster-one">
            <span className="poster-label">AI & TECHNOLOGY</span>
            <div className="poster-art poster-ai">✳</div>
            <h3>Think Beyond AI.</h3>
            <p>Explore the future</p>
            <span className="poster-number">01 / 03</span>
          </div>

          <div className="floating-event poster-two">
            <span className="poster-label">DEVELOPER MEETUP</span>
            <div className="poster-art poster-code">&lt;/&gt;</div>
            <h3>Build. Share. Connect.</h3>
            <p>Meet your community</p>
            <span className="poster-number">02 / 03</span>
          </div>

          <div className="floating-event poster-three">
            <span className="poster-label">HACKATHON</span>
            <div className="poster-art poster-hack">⚡</div>
            <h3>Ideas Into Action.</h3>
            <p>Create something amazing</p>
            <span className="poster-number">03 / 03</span>
          </div>

          <div className="visual-caption">
            <span className="caption-star">✳</span>
            Experiences worth discovering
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
            <h2>Featured Events<span>.</span></h2>
            <p>
              Explore technology events and learning experiences
              curated for curious minds.
            </p>
          </div>

          <Link to="/events" className="view-all-btn">
            View All Events <span>↗</span>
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

