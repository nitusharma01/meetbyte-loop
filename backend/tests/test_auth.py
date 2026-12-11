from fastapi.testclient import TestClient
from app.main import app
from app.database import SessionLocal
from app.models import User
import uuid

client = TestClient(app)

# Registration Tests
def test_register_user():
    response = client.post(
        "/api/auth/register",
        json={
            "username": "Nitu",
            "email": f"nitu_{uuid.uuid4().hex}@gmail.com",
            "password": "Test@123"
        }
    )

    assert response.status_code == 201


def test_register_duplicate_email():
    user_data = {
        "username": "TestUser",
        "email": f"test_{uuid.uuid4().hex}@gmail.com",
        "password": "Test@123"
    }

    response1 = client.post("/api/auth/register", json=user_data)
    assert response1.status_code == 201

    response2 = client.post("/api/auth/register", json=user_data)
    assert response2.status_code == 400


def test_password_is_hashed():
    db = SessionLocal()

    try:
        user = db.query(User).filter(
            User.email == "nitu_final@gmail.com"
        ).first()

        assert user is not None
        assert user.password != "Test@123"

    finally:
        db.close()


def test_register_missing_fields():
    response = client.post(
        "/api/auth/register",
        json={"username": "TestUser"}
    )

    assert response.status_code == 422

# Login Tests
def test_login_success():
    response = client.post(
        "/api/auth/login",
        json={
            "email": "nitu_final@gmail.com",
            "password": "Test@123"
        }
    )

    assert response.status_code == 200
    assert "access_token" in response.json()


def test_login_wrong_password():
    response = client.post(
        "/api/auth/login",
        json={
            "email": "nitu_new@gmail.com",
            "password": "Wrong@123"
        }
    )

    assert response.status_code == 401


def test_login_user_not_found():
    response = client.post(
        "/api/auth/login",
        json={
            "email": "unknown_user@gmail.com",
            "password": "Test@123"
        }
    )

    assert response.status_code == 401

# def test_search_event_by_name():
#     headers = get_auth_headers()

#     response = client.get(
#         "/api/events/?name=Python",
#         headers=headers
#     )

#     assert response.status_code == 200
#     assert isinstance(response.json(), list)


# def test_filter_event_by_category():
#     headers = get_auth_headers()

#     response = client.get(
#         "/api/events/?category=Technology",
#         headers=headers
#     )

#     assert response.status_code == 200
#     assert isinstance(response.json(), list)


# def test_filter_event_by_venue():
#     headers = get_auth_headers()

#     response = client.get(
#         "/api/events/?venue=Ahmedabad",
#         headers=headers
#     )

#     assert response.status_code == 200
#     assert isinstance(response.json(), list)


# def test_search_event_by_name_not_found():
#     headers = get_auth_headers()

#     response = client.get(
#         "/api/events/?name=NoSuchEvent123",
#         headers=headers
#     )

#     assert response.status_code == 200
#     assert response.json() == []


















# from fastapi.testclient import TestClient
# from app.main import app
# from app.database import SessionLocal
# from app.models import User

# client = TestClient(app)


# def test_register_user():
#     response = client.post(
#         "/api/auth/register",
#         json={
#             "username": "Nitu",
#             "email": "nitu_new@gmail.com",
#             "password": "Test@123"
#         }
#     )

#     assert response.status_code == 201, response.json()


# def test_register_duplicate_email():
#     user_data = {
#         "username": "Nitu",
#         "email": "nitu_duplicatnewe@gmail.com",
#         "password": "Test@123"
#     }

#     # First registration
#     response1 = client.post("/api/auth/register", json=user_data)
#     assert response1.status_code == 201

#     # Second registration with same email
#     response2 = client.post("/api/auth/register", json=user_data)
#     assert response2.status_code == 400

#     assert response2.json()["detail"] == "Email already registered"

# def test_password_is_hashed():
#     db = SessionLocal()

#     user = db.query(User).filter(
#         User.email == "nitu_test3@gmail.com"
#     ).first()

#     assert user is not None
#     assert user.password != "Test@123"

#     db.close()

# def test_register_missing_fields():
#     response = client.post(
#         "/api/auth/register",
#         json={
#             "username": "TestUser"
#         }
#     )

#     assert response.status_code == 422