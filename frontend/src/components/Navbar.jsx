import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Meetbyte<span>Loop</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>
        <Link to="/my-bookings">My Bookings</Link>
      </div>

      <div className="nav-actions">
        <Link to="/login" className="login-link">Login</Link>
        <Link to="/register" className="register-btn">Get Started</Link>
      </div>
    </nav>
  );
}

export default Navbar;