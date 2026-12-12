import { useEffect, useState } from "react";
import api from "../services/api";
import "./AdminDashboard.css";
import AdminEvents from "./AdminEvents";

function AdminDashboard() {
  const [stats, setStats] = useState({
    total_users: 0,
    total_events: 0,
    total_bookings: 0,
  });

  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchStats() {
    try {
      const response = await api.get("/admin/stats");
      setStats(response.data);
    } catch (error) {
      console.error("Unable to fetch admin stats", error);
    }
  }

  async function fetchBookings() {
    try {
      const response = await api.get("/admin/bookings");
      setBookings(response.data);
    } catch (error) {
      console.error("Unable to fetch bookings", error);
    }
  }

  async function fetchUsers() {
    try {
      const response = await api.get("/admin/users");
      setUsers(response.data);
    } catch (error) {
      console.error("Unable to fetch users", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStats();
    fetchBookings();
    fetchUsers();
  }, []);

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <p>Welcome to MeetbyteLoop Admin Panel</p>

      {loading ? (
        <h3>Loading statistics...</h3>
      ) : (
        <div className="admin-stats">
          <div className="admin-card">
            <h3>Total Users</h3>
            <h2>{stats.total_users}</h2>
          </div>

          <div className="admin-card">
            <h3>Total Events</h3>
            <h2>{stats.total_events}</h2>
          </div>

          <div className="admin-card">
            <h3>Total Bookings</h3>
            <h2>{stats.total_bookings}</h2>
          </div>
        </div>
      )}

      <AdminEvents onStatsChange={fetchStats} />

      {/* All Bookings */}
      <div className="admin-bookings">
        <h2>All Bookings</h2>

        {bookings.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Event</th>
                <th>Tickets</th>
                <th>Total Price</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.booking_id}>
                  <td>{booking.username}</td>
                  <td>{booking.email}</td>
                  <td>{booking.event_name}</td>
                  <td>{booking.tickets}</td>
                  <td>₹{booking.total_price}</td>
                  <td>{booking.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Registered Users */}
      <div className="admin-users">
        <h2>Registered Users</h2>

        {loading ? (
          <p>Loading users...</p>
        ) : users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>User ID</th>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.user_id}>
                  <td>{user.user_id}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;


// import { useEffect, useState } from "react";
// import api from "../services/api";
// import "./AdminDashboard.css";
// import AdminEvents from "./AdminEvents";

// function AdminDashboard() {
//   const [stats, setStats] = useState({
//     total_users: 0,
//     total_events: 0,
//     total_bookings: 0,
//   });

//   const [loading, setLoading] = useState(true);

//       async function fetchStats() {
//       try {
//         const response = await api.get("/admin/stats");
//         setStats(response.data);
//       } catch (error) {
//         console.error("Unable to fetch admin stats", error);
//       } finally {
//         setLoading(false);
//       }
//     }

//   useEffect(() => {


//     fetchStats();
//   }, []);

//   return (
//     <div className="admin-dashboard">
//       <h1>Admin Dashboard</h1>
//       <p>Welcome to MeetbyteLoop Admin Panel</p>

//       {loading ? (
//         <h3>Loading statistics...</h3>
//       ) : (
//         <div className="admin-stats">
//           <div className="admin-card">
//             <h3>Total Users</h3>
//             <h2>{stats.total_users}</h2>
//           </div>

//           <div className="admin-card">
//             <h3>Total Events</h3>
//             <h2>{stats.total_events}</h2>
//           </div>

//           <div className="admin-card">
//             <h3>Total Bookings</h3>
//             <h2>{stats.total_bookings}</h2>
//           </div>
//         </div>
//       )}
//       <AdminEvents onStatsChange={fetchStats} />
//     </div>
//   );
// }

// export default AdminDashboard;
