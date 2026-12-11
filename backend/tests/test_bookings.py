import uuid
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def setup_booking_data(seats=10):
    email = f"booking_{uuid.uuid4().hex[:8]}@gmail.com"

    client.post(
        "/api/auth/register",
        json={
            "username": "BookingTester",
            "email": email,
            "password": "Test@123"
        }
    )

    login = client.post(
        "/api/auth/login",
        json={
            "email": email,
            "password": "Test@123"
        }
    )

    token = login.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    event = client.post(
        "/api/events/",
        headers=headers,
        json={
            "event_code": f"EVT{uuid.uuid4().hex[:8]}",
            "name": "Booking Test Event",
            "venue": "Ahmedabad",
            "category": "Technology",
            "date_time": "2027-01-15T10:00:00",
            "ticket_price": 500,
            "available_seats": seats
        }
    )

    event_id = event.json()["id"]

    return headers, event_id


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

    event = client.get(
        f"/api/events/{event_id}",
        headers=headers
    )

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
    headers, event_id = setup_booking_data(seats=10)

    response = client.post(
        "/api/bookings/",
        json={"event_id": event_id, "tickets": 2},
        headers=headers
    )

    booking_id = response.json()["id"]

    cancel_response = client.delete(
        f"/api/bookings/{booking_id}",
        headers=headers
    )

    assert cancel_response.status_code == 200
    assert cancel_response.json()["status"] == "cancelled"

    event_response = client.get(
        f"/api/events/{event_id}",
        headers=headers
    )

    assert event_response.json()["available_seats"] == 10