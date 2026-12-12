
import uuid
import os
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def get_auth_headers():
    unique_id = uuid.uuid4().hex[:8]
    email = f"event_admin_{unique_id}@gmail.com"
    password = "Test@123"

    register = client.post(
        "/api/auth/admin-register",
        json={
            "username": "EventAdmin",
            "email": email,
            "password": password,
            "invite_code": os.getenv("ADMIN_INVITE_CODE")
        }
    )

    assert register.status_code == 201, register.json()

    response = client.post(
        "/api/auth/login",
        json={
            "email": email,
            "password": password,
            "role": "admin"
        }
    )

    assert response.status_code == 200, response.json()

    token = response.json()["access_token"]

    return {"Authorization": f"Bearer {token}"}


def test_create_event():
    headers = get_auth_headers()
    unique_id = uuid.uuid4().hex[:8]

    response = client.post(
        "/api/events/",
        headers=headers,
        json={
            "event_code": f"EVT{unique_id}",
            "name": f"Python Workshop {unique_id}",
            "venue": "Ahmedabad",
            "category": "Technology",
            "date_time": "2027-01-15T10:00:00",
            "ticket_price": 500,
            "available_seats": 100
        }
    )

    assert response.status_code == 201


def test_get_events():
    response = client.get("/api/events/")

    assert response.status_code == 200


def test_update_event():
    headers = get_auth_headers()
    unique_id = uuid.uuid4().hex[:8]

    create_response = client.post(
        "/api/events/",
        headers=headers,
        json={
            "event_code": f"EVT{unique_id}",
            "name": f"Python Workshop {unique_id}",
            "venue": "Ahmedabad",
            "category": "Technology",
            "date_time": "2027-01-15T10:00:00",
            "ticket_price": 500,
            "available_seats": 100
        }
    )

    assert create_response.status_code == 201
    event_id = create_response.json()["id"]

    response = client.put(
        f"/api/events/{event_id}",
        headers=headers,
        json={
            "name": f"Advanced Python Workshop {unique_id}",
            "venue": "Vadodara",
            "category": "Technology",
            "date_time": "2027-01-20T10:00:00",
            "ticket_price": 700,
            "available_seats": 80
        }
    )

    assert response.status_code == 200


def test_delete_event():
    headers = get_auth_headers()
    unique_id = uuid.uuid4().hex[:8]

    create_response = client.post(
        "/api/events/",
        headers=headers,
        json={
            "event_code": f"EVT{unique_id}",
            "name": f"Delete Test Event {unique_id}",
            "venue": "Ahmedabad",
            "category": "Technology",
            "date_time": "2027-01-15T10:00:00",
            "ticket_price": 500,
            "available_seats": 100
        }
    )

    assert create_response.status_code == 201
    event_id = create_response.json()["id"]

    response = client.delete(
        f"/api/events/{event_id}",
        headers=headers
    )

    assert response.status_code == 204


def test_search_event_by_name():
    response = client.get("/api/events/?name=Python")

    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_filter_event_by_category():
    response = client.get("/api/events/?category=Technology")

    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_filter_event_by_venue():
    response = client.get("/api/events/?venue=Ahmedabad")

    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_search_event_by_name_not_found():
    response = client.get("/api/events/?name=NoSuchEvent123")

    assert response.status_code == 200
    assert response.json() == []


