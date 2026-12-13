from fastapi.testclient import TestClient
from app.main import app
from app.database import SessionLocal
from app.models import User
import uuid

client = TestClient(app)


def create_test_user():
    user_data = {
        "username": "TestUser",
        "email": f"test_{uuid.uuid4().hex}@gmail.com",
        "password": "Test@123"
    }

    response = client.post("/api/auth/register", json=user_data)

    assert response.status_code == 201

    return user_data


# Registration Tests

def test_register_user():
    user_data = {
        "username": "Nitu",
        "email": f"nitu_{uuid.uuid4().hex}@gmail.com",
        "password": "Test@123"
    }

    response = client.post("/api/auth/register", json=user_data)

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
    user_data = create_test_user()

    db = SessionLocal()

    try:
        user = db.query(User).filter(
            User.email == user_data["email"]
        ).first()

        assert user is not None
        assert user.password != user_data["password"]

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
    user_data = create_test_user()

    response = client.post(
        "/api/auth/login",
        json={
            "email": user_data["email"],
            "password": user_data["password"],
            "role": "user"
        }
    )

    assert response.status_code == 200
    assert "access_token" in response.json()


def test_login_wrong_password():
    user_data = create_test_user()

    response = client.post(
        "/api/auth/login",
        json={
            "email": user_data["email"],
            "password": "Wrong@123",
            "role": "user"
        }
    )

    assert response.status_code == 401


def test_login_user_not_found():
    response = client.post(
        "/api/auth/login",
        json={
            "email": f"unknown_{uuid.uuid4().hex}@gmail.com",
            "password": "Test@123",
            "role": "user"
        }
    )

    assert response.status_code == 401