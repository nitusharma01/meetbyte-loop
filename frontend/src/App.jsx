import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Events from "./pages/Events";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EventDetails from "./pages/EventDetails";
import Register from "./pages/Register";






function Login() {
  return <h1>Welcome Back</h1>;
}

function MyBookings() {
  return <h1>My Bookings</h1>;
}

function AdminDashboard() {
  return <h1>Admin Dashboard</h1>;
}

function EventForm() {
  return <h1>Add / Edit Event</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/event-form" element={<EventForm />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;