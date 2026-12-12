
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
            "password": "Test@123",
            "role": "user"
        }
    )

    assert response.status_code == 200
    assert "access_token" in response.json()


def test_login_wrong_password():
    response = client.post(
        "/api/auth/login",
        json={
            "email": "nitu_new@gmail.com",
            "password": "Wrong@123",
            "role": "user"
        }
    )

    assert response.status_code == 401


def test_login_user_not_found():
    response = client.post(
        "/api/auth/login",
        json={
            "email": "unknown_user@gmail.com",
            "password": "Test@123",
            "role": "user"
        }
    )

    assert response.status_code == 401

