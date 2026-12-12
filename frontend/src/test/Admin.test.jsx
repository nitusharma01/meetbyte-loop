import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import api from "../services/api";
import AdminDashboard from "../pages/AdminDashboard";

vi.mock("../services/api", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}));

const mockEvent = {
  id: 1,
  event_code: "EVT001",
  name: "Python Workshop",
  venue: "Ahmedabad",
  category: "Technology",
  date_time: "2027-12-20T10:00:00",
  ticket_price: 500,
  available_seats: 50,
};

describe("Admin Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal("alert", vi.fn());
    vi.stubGlobal("confirm", vi.fn(() => true));

    api.get.mockImplementation((url) => {
      if (url === "/admin/stats") {
        return Promise.resolve({
          data: {
            total_users: 10,
            total_events: 5,
            total_bookings: 8,
          },
        });
      }

      if (url === "/admin/bookings") {
        return Promise.resolve({ data: [] });
      }

      if (url === "/admin/users") {
        return Promise.resolve({ data: [] });
      }

      if (url === "/events/") {
        return Promise.resolve({ data: [mockEvent] });
      }

      return Promise.resolve({ data: [] });
    });
  });

  it("should display admin dashboard statistics", async () => {
    render(
      <MemoryRouter>
        <AdminDashboard />
      </MemoryRouter>
    );

    expect(
      await screen.findByText("Admin Dashboard")
    ).toBeInTheDocument();

    expect(screen.getByText("Total Users")).toBeInTheDocument();
    expect(screen.getByText("Total Events")).toBeInTheDocument();
    expect(screen.getByText("Total Bookings")).toBeInTheDocument();

    expect(screen.getByText("10")).toBeInTheDocument();
  });

  it("should display existing events", async () => {
    render(
      <MemoryRouter>
        <AdminDashboard />
      </MemoryRouter>
    );

    expect(
      await screen.findByText("Python Workshop")
    ).toBeInTheDocument();
  });

  it("should create an event", async () => {
    api.post.mockResolvedValue({
      data: { message: "Event created successfully" },
    });

    render(
      <MemoryRouter>
        <AdminDashboard />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText("Event Code"), {
      target: { value: "EVT002" },
    });

    fireEvent.change(screen.getByPlaceholderText("Event Name"), {
      target: { value: "React Workshop" },
    });

    fireEvent.change(screen.getByPlaceholderText("Venue"), {
      target: { value: "Vadodara" },
    });

    fireEvent.change(screen.getByPlaceholderText("Category"), {
      target: { value: "Technology" },
    });

  fireEvent.change(document.querySelector('input[name="date_time"]'), {
  target: { value: "2027-12-20T10:00" },
});

    fireEvent.change(screen.getByPlaceholderText("Ticket Price"), {
      target: { value: "500" },
    });

    fireEvent.change(screen.getByPlaceholderText("Available Seats"), {
      target: { value: "50" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Create Event" }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith(
        "/events/",
        expect.objectContaining({
          event_code: "EVT002",
          name: "React Workshop",
          venue: "Vadodara",
          ticket_price: 500,
          available_seats: 50,
        })
      );
    });
  });

  it("should delete an event", async () => {
    api.delete.mockResolvedValue({});

    render(
      <MemoryRouter>
        <AdminDashboard />
      </MemoryRouter>
    );

    await screen.findByText("Python Workshop");

    fireEvent.click(screen.getByRole("button", { name: "Delete" }));

    await waitFor(() => {
      expect(api.delete).toHaveBeenCalledWith("/events/1");
    });
  });
});