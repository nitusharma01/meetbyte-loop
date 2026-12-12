import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { isLoggedIn, isAdmin, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Meetbyte<span>Loop</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>

        {isLoggedIn && <Link to="/my-bookings">My Bookings</Link>}

        {isAdmin && <Link to="/admin">Admin Dashboard</Link>}
      </div>

      <div className="nav-actions">
        {isLoggedIn ? (
          <button className="register-btn" onClick={logout}>
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="login-link">Login</Link>
            <Link to="/register" className="register-btn">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;