import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import api from "../services/api";
import Events from "../pages/Events";
import Booking from "../pages/Booking";

vi.mock("../services/api", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

const mockEvent = {
  id: 1,
  name: "Python Workshop",
  venue: "Ahmedabad",
  category: "Technology",
  date_time: "2027-12-20T10:00:00",
  ticket_price: 500,
  available_seats: 20,
};

describe("Events Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should display events", async () => {
    api.get.mockResolvedValue({ data: [mockEvent] });

    render(
      <MemoryRouter>
        <Events />
      </MemoryRouter>
    );

    expect(await screen.findByText("Explore Events")).toBeInTheDocument();
    expect(await screen.findByText("Python Workshop")).toBeInTheDocument();
  });

  it("should search events by name", async () => {
    api.get.mockResolvedValue({ data: [mockEvent] });

    render(
      <MemoryRouter>
        <Events />
      </MemoryRouter>
    );

    await screen.findByText("Python Workshop");

    fireEvent.change(
      screen.getByPlaceholderText("Search by event name or venue..."),
      { target: { value: "Python" } }
    );

    expect(screen.getByText("Python Workshop")).toBeInTheDocument();
  });
});

describe("Booking Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal("alert", vi.fn());
  });

  it("should book tickets successfully", async () => {
    api.get.mockResolvedValue({ data: mockEvent });
    api.post.mockResolvedValue({ data: { message: "Booking successful" } });

    render(
      <MemoryRouter initialEntries={["/booking/1"]}>
        <Routes>
          <Route path="/booking/:id" element={<Booking />} />
          <Route path="/my-bookings" element={<h1>My Bookings</h1>} />
        </Routes>
      </MemoryRouter>
    );

    fireEvent.click(
      await screen.findByRole("button", { name: "Confirm Booking" })
    );

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith("/bookings/", {
        event_id: 1,
        tickets: 1,
      });
    });

    expect(await screen.findByText("My Bookings")).toBeInTheDocument();
  });

  it("should disable booking for expired events", async () => {
    api.get.mockResolvedValue({
      data: {
        ...mockEvent,
        date_time: "2020-01-01T10:00:00",
      },
    });

    render(
      <MemoryRouter initialEntries={["/booking/1"]}>
        <Routes>
          <Route path="/booking/:id" element={<Booking />} />
        </Routes>
      </MemoryRouter>
    );

    expect(
      await screen.findByText("This event has expired. Booking is closed.")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Confirm Booking" })
    ).toBeDisabled();
  });
});