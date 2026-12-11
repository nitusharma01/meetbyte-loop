import uuid
from fastapi.testclient import TestClient
from app.main import app
import uuid
client = TestClient(app)


def get_auth_headers():
    email = f"event_test_{uuid.uuid4().hex[:8]}@gmail.com"

    client.post(
        "/api/auth/register",
        json={
            "username": "EventTester",
            "email": email,
            "password": "Test@123"
        }
    )

    response = client.post(
        "/api/auth/login",
        json={
            "email": email,
            "password": "Test@123"
        }
    )

    token = response.json()["access_token"]

    return {"Authorization": f"Bearer {token}"}


def test_create_event():
    headers = get_auth_headers()

    response = client.post(
        "/api/events/",
        headers=headers,
        json={
            "event_code": f"EVT{uuid.uuid4().hex[:8]}",
            "name": "Python Workshop",
            "venue": "Ahmedabad",
            "category": "Technology",
            "date_time": "2027-01-15T10:00:00",
            "ticket_price": 500,
            "available_seats": 100
        }
    )

    assert response.status_code == 201


def test_get_events():
    headers = get_auth_headers()

    response = client.get("/api/events/", headers=headers)

    assert response.status_code == 200


def test_update_event():
    headers = get_auth_headers()

    create_response = client.post(
        "/api/events/",
        headers=headers,
        json={
            "event_code": f"EVT{uuid.uuid4().hex[:8]}",
            "name": "Python Workshop",
            "venue": "Ahmedabad",
            "category": "Technology",
            "date_time": "2027-01-15T10:00:00",
            "ticket_price": 500,
            "available_seats": 100
        }
    )

    event_id = create_response.json()["id"]

    response = client.put(
        f"/api/events/{event_id}",
        headers=headers,
        json={
            "name": "Advanced Python Workshop",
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

    create_response = client.post(
        "/api/events/",
        headers=headers,
        json={
            "event_code": f"EVT{uuid.uuid4().hex[:8]}",
            "name": "Delete Test Event",
            "venue": "Ahmedabad",
            "category": "Technology",
            "date_time": "2027-01-15T10:00:00",
            "ticket_price": 500,
            "available_seats": 100
        }
    )

    event_id = create_response.json()["id"]

    response = client.delete(
        f"/api/events/{event_id}",
        headers=headers
    )

    assert response.status_code == 204

def test_search_event_by_name():
    headers = get_auth_headers()

    response = client.get(
        "/api/events/?name=Python",
        headers=headers
    )

    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_filter_event_by_category():
    headers = get_auth_headers()

    response = client.get(
        "/api/events/?category=Technology",
        headers=headers
    )

    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_filter_event_by_venue():
    headers = get_auth_headers()

    response = client.get(
        "/api/events/?venue=Ahmedabad",
        headers=headers
    )

    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_search_event_by_name_not_found():
    headers = get_auth_headers()

    response = client.get(
        "/api/events/?name=NoSuchEvent123",
        headers=headers
    )

    assert response.status_code == 200
    assert response.json() == []

