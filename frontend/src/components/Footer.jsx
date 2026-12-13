import "../css/Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>Meetbyte<span>Loop</span></h2>
          <p>Discover. Connect. Grow.</p>
          <p>Connecting technology enthusiasts and developer communities.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/events">Events</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/events">Technology Events</Link>
          <Link to="/events">Workshops</Link>
          <Link to="/events">Developer Meetups</Link>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 MeetbyteLoop. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;