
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

  const [loading, setLoading] = useState(true);

      async function fetchStats() {
      try {
        const response = await api.get("/admin/stats");
        setStats(response.data);
      } catch (error) {
        console.error("Unable to fetch admin stats", error);
      } finally {
        setLoading(false);
      }
    }

  useEffect(() => {


    fetchStats();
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
    </div>
  );
}

export default AdminDashboard;
