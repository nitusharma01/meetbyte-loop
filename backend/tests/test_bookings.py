import uuid
import os
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def get_auth_headers(email, password, role):
    response = client.post(
        "/api/auth/login",
        json={
            "email": email,
            "password": password,
            "role": role
        }
    )

    assert response.status_code == 200, response.json()

    token = response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def setup_booking_data(seats=10):
    unique_id = uuid.uuid4().hex[:8]
    password = "Test@123"

    # Register Admin
    admin_email = f"admin_{unique_id}@gmail.com"

    admin_response = client.post(
        "/api/auth/admin-register",
        json={
            "username": "BookingAdmin",
            "email": admin_email,
            "password": password,
            "invite_code": os.getenv("ADMIN_INVITE_CODE")
        }
    )

    assert admin_response.status_code == 201, admin_response.json()

    # Admin Login
    admin_headers = get_auth_headers(
        admin_email, password, "admin"
    )

    # Create Event as Admin
    event = client.post(
        "/api/events/",
        headers=admin_headers,
        json={
            "event_code": f"EVT{unique_id}",
            "name": f"Booking Test Event {unique_id}",
            "venue": "Ahmedabad",
            "category": "Technology",
            "date_time": "2027-01-15T10:00:00",
            "ticket_price": 500,
            "available_seats": seats
        }
    )

    assert event.status_code == 201, event.json()
    event_id = event.json()["id"]

    # Register Normal User
    user_email = f"user_{unique_id}@gmail.com"

    user_response = client.post(
        "/api/auth/register",
        json={
            "username": "BookingTester",
            "email": user_email,
            "password": password
        }
    )

    assert user_response.status_code == 201, user_response.json()

    # User Login
    user_headers = get_auth_headers(
        user_email, password, "user"
    )

    return user_headers, event_id


def test_create_booking():
    headers, event_id = setup_booking_data()

    response = client.post(
        "/api/bookings/",
        headers=headers,
        json={
            "event_id": event_id,
            "tickets": 2
        }
    )

    assert response.status_code == 201
    assert response.json()["total_price"] == 1000

    event = client.get(f"/api/events/{event_id}")

    assert event.json()["available_seats"] == 8


def test_booking_more_than_available_seats():
    headers, event_id = setup_booking_data(seats=2)

    response = client.post(
        "/api/bookings/",
        headers=headers,
        json={
            "event_id": event_id,
            "tickets": 5
        }
    )

    assert response.status_code == 400


def test_cancel_booking():
    headers, event_id = setup_booking_data()

    response = client.post(
        "/api/bookings/",
        json={
            "event_id": event_id,
            "tickets": 2
        },
        headers=headers
    )

    assert response.status_code == 201, response.json()

    booking_id = response.json()["id"]

    cancel_response = client.delete(
        f"/api/bookings/{booking_id}",
        headers=headers
    )

    assert cancel_response.status_code == 200
    assert cancel_response.json()["status"] == "cancelled"

    event_response = client.get(f"/api/events/{event_id}")

    assert event_response.json()["available_seats"] == 10

