import "../css/Navbar.css";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isLoggedIn, isAdmin, user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Meetbyte<span>Loop</span>
        <span className="logo-dot">.</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>

        {isLoggedIn && !isAdmin && (
          <Link to="/my-bookings">My Bookings</Link>
        )}

        {isAdmin && (
          <Link to="/admin">Admin Dashboard</Link>
        )}
      </div>

      <div className="nav-actions">
        {isLoggedIn ? (
          <>
            <span className="user-info">
              {user?.username} ({isAdmin ? "Admin" : "User"})
            </span>

            <button className="nav-cta" onClick={logout}>
              Logout <span>↗</span>
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-link">
              Login
            </Link>

            <Link to="/register" className="nav-cta">
              Get Started <span>↗</span>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import "./Navbar.css";

// function Navbar() {
//   const { isLoggedIn, isAdmin, logout } = useAuth();

//   return (
//     <nav className="navbar">
//       {/* Brand Logo */}
//       <Link to="/" className="logo">
//         Meetbyte<span>Loop</span>
//         <span className="logo-dot">.</span>
//       </Link>

//       {/* Navigation Links */}
//       <div className="nav-links">
//         <Link to="/">Home</Link>
//         <Link to="/events">Events</Link>

//         {isLoggedIn && (
//           <Link to="/my-bookings">My Bookings</Link>
//         )}

//         {isAdmin && (
//           <Link to="/admin">Admin Dashboard</Link>
//         )}
//       </div>

//       {/* Authentication Actions */}
//       <div className="nav-actions">
//         {isLoggedIn ? (
//           <button className="nav-cta" onClick={logout}>
//             Logout <span>↗</span>
//           </button>
//         ) : (
//           <>
//             <Link to="/login" className="login-link">
//               Login
//             </Link>

//             <Link to="/register" className="nav-cta">
//               Get Started <span>↗</span>
//             </Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

