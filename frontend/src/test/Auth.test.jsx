import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import axios from "axios";
import Login from "../pages/Login";
import Register from "../pages/Register";

const mockNavigate = vi.fn();
const mockLogin = vi.fn();

vi.mock("axios", () => ({
  default: {
    post: vi.fn(),
  },
}));

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock("../context/AuthContext", () => ({
  useAuth: () => ({
    login: mockLogin,
  }),
}));

function renderPage(page) {
  return render(
    <MemoryRouter>
      {page}
    </MemoryRouter>
  );
}

describe("Login Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should login successfully", async () => {
    axios.post.mockResolvedValue({
      data: { access_token: "test-token" },
    });

    renderPage(<Login />);

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "test@gmail.com" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter your password"), {
      target: { value: "Test@123" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Login" }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith("test-token");
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });

  it("should display error for failed login", async () => {
    axios.post.mockRejectedValue({
      response: {
        data: { detail: "Invalid email or password" },
      },
    });

    renderPage(<Login />);

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "wrong@gmail.com" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter your password"), {
      target: { value: "wrong123" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Login" }));

    expect(
      await screen.findByText("Invalid email or password")
    ).toBeInTheDocument();
  });
});

describe("Register Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should show error when passwords do not match", async () => {
    renderPage(<Register />);

    fireEvent.change(screen.getByPlaceholderText("Enter your username"), {
      target: { value: "TestUser" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "test@gmail.com" },
    });

    fireEvent.change(screen.getByPlaceholderText("Create password"), {
      target: { value: "Test@123" },
    });

    fireEvent.change(screen.getByPlaceholderText("Confirm password"), {
      target: { value: "Wrong@123" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: "Create Account" })
    );

    expect(await screen.findByText("Passwords do not match"))
      .toBeInTheDocument();

    expect(axios.post).not.toHaveBeenCalled();
  });

  it("should register successfully", async () => {
    axios.post.mockResolvedValue({
      data: { message: "Registration successful" },
    });

    renderPage(<Register />);

    fireEvent.change(screen.getByPlaceholderText("Enter your username"), {
      target: { value: "TestUser" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
      target: { value: "test@gmail.com" },
    });

    fireEvent.change(screen.getByPlaceholderText("Create password"), {
      target: { value: "Test@123" },
    });

    fireEvent.change(screen.getByPlaceholderText("Confirm password"), {
      target: { value: "Test@123" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: "Create Account" })
    );

    expect(
      await screen.findByText("Registration successful")
    ).toBeInTheDocument();
  });
});