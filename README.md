# MeetbyteLoop.

> **Discover. Connect. Grow.**
> A full-stack platform for discovering, browsing and booking technology events — workshops, hackathons and developer meetups.

---

## Table of Contents

1. [Introduction](#introduction)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Getting Started](#getting-started)
6. [TDD Workflow](#tdd-workflow)
7. [API](#api)
8. [Screenshots](#screenshots)
9. [My Usage of AI](#my-usage-of-ai)

---

## Introduction

MeetbyteLoop is an event discovery and booking web application for the developer community. Visitors can browse events by category (AI & Machine Learning, Python, Web Development, Software Engineering, Testing, Developer Community, Career & Growth), search by name or venue, and see date, location, price and seat availability at a glance. Registered users can book seats, while admins manage events and users from a dedicated dashboard.

The backend is a **FastAPI** REST API backed by **PostgreSQL** with JWT-based authentication and role-based access (`user` / `admin`). It was built **test-first** using `pytest`.

---

## Features

**For visitors and users**
- Landing page with featured events and category browsing
- Event listing with search (event name / venue) and category filter
- Event cards showing date, city, seats available and price (₹)
- User registration and login (JWT)
- Seat booking for events

**For admins**
- Separate Admin Login
- Admin dashboard with live totals: users, events and bookings
- Create, update and delete events (event code, name, venue, category, etc.)
- Registered users table (ID, username, email, role)

**Platform**
- Role-based access control (`user` vs `admin`)
- Secure password hashing with Argon2
- Interactive, auto-generated API docs (Swagger UI)
- Automated test suite with pytest

---

## Tech Stack

| Layer | Technology |
|---|---|
| API | FastAPI, Starlette, Uvicorn |
| Database | PostgreSQL via `psycopg` 3 + SQLAlchemy 2 |
| Validation | Pydantic v2, email-validator |
| Auth | python-jose (JWT), pwdlib + argon2-cffi (password hashing) |
| Testing | pytest, httpx (`TestClient`) |
| Frontend | Vite dev server (runs on `localhost:5173`) |

---

## Project Structure

> Adjust the tree below to match your actual folders.

```
meetbyteloop/
├── backend/
│   ├── app/
│   │   ├── main.py            # FastAPI app, router registration, CORS
│   │   ├── database.py        # SQLAlchemy engine & session
│   │   ├── models/            # SQLAlchemy models (User, Event, Booking)
│   │   ├── schemas/           # Pydantic request/response schemas
│   │   ├── routers/
│   │   │   ├── auth.py        # /api/auth/*
│   │   │   └── events.py      # /api/events/*
│   │   ├── core/
│   │   │   ├── security.py    # hashing, JWT creation/verification
│   │   │   └── config.py      # settings / environment variables
│   │   └── dependencies.py    # get_db, get_current_user, require_admin
│   ├── tests/                 # pytest test suite
│   ├── requirements.txt
│   └── .env                   # not committed (see .gitignore)
├── frontend/                  # Vite app (pages: Home, Events, Login, Admin Dashboard)
├── docs/
│   └── screenshots/
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- Python 3.11+
- PostgreSQL 14+
- Node.js 18+ (for the frontend)

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/meetbyteloop.git
cd meetbyteloop
```

### 2. Backend setup

```bash
cd backend

# create & activate a virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# install dependencies
pip install -r requirements.txt
```

### 3. Configure environment variables

Create a `.env` file in `backend/` (never commit it):

```env
DATABASE_URL=postgresql+psycopg://<user>:<password>@localhost:5432/meetbyteloop
SECRET_KEY=<a-long-random-string>
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

Generate a strong secret with:

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

### 4. Create the database

```bash
createdb meetbyteloop
```

Tables are created on startup (or via your migration step — update this line to match your setup).

### 5. Run the API

```bash
uvicorn app.main:app --reload
```

- API: http://localhost:8000
- Swagger docs: http://localhost:8000/docs

### 6. Run the frontend

```bash
cd ../frontend
npm install
npm run dev
```

Open http://localhost:5173.

### 7. Run the tests

```bash
cd backend
pytest -v
```

---

## TDD Workflow

Features were developed using the **Red → Green → Refactor** cycle:

1. **Red** — write a failing `pytest` test that describes the behaviour (e.g. "a non-admin cannot create an event → `403`").
2. **Green** — write the minimum code in the router/service to make the test pass.
3. **Refactor** — clean up (extract dependencies, remove duplication) while keeping the suite green.
4. **Commit** — small commits, typically `test: ...` followed by `feat: ...`.

Example cycle for event creation:

```python
# tests/test_events.py
def test_admin_can_create_event(client, admin_token):
    payload = {
        "event_code": "PY-001",
        "name": "Python Developer Bootcamp",
        "venue": "Vadodara",
        "category": "Python",
        "price": 299,
        "seats": 25,
    }
    res = client.post(
        "/api/events/",
        json=payload,
        headers={"Authorization": f"Bearer {admin_token}"},
    )
    assert res.status_code == 201
    assert res.json()["name"] == "Python Developer Bootcamp"


def test_regular_user_cannot_create_event(client, user_token):
    res = client.post(
        "/api/events/",
        json={},
        headers={"Authorization": f"Bearer {user_token}"},
    )
    assert res.status_code in (403, 422)
```

**What the test suite covers**
- Auth: register, login, wrong password, duplicate email, `/me` with and without token
- Role checks: admin-only endpoints reject normal users
- Events: create, list, get by id, update, delete, not-found cases
- Bookings: seat availability and booking rules

> Update the lists above to reflect your real tests. Add a coverage badge if you use `pytest-cov`.

---

## API

Base URL: `http://localhost:8000` — interactive docs at `/docs`.
Protected routes need the header `Authorization: Bearer <token>` (use the **Authorize** button in Swagger).

### Authentication

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/admin-register` | Register an admin | See note below |
| POST | `/api/auth/login` | Log in, returns JWT | Public |
| GET | `/api/auth/me` | Get current user profile | Token |

### Events

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/events/` | Create an event | Admin |
| GET | `/api/events/` | List events (search / filter) | Public |
| GET | `/api/events/{event_id}` | Get one event | Public |
| PUT | `/api/events/{event_id}` | Update an event | Admin |
| DELETE | `/api/events/{event_id}` | Delete an event | Admin |

> Add a **Bookings** / **Admin** table here if your API exposes those routes (e.g. `POST /api/bookings/`, `GET /api/admin/stats`).

> **Note:** `admin-register` should be protected in production (for example with an admin invite code or by requiring an existing admin token), otherwise anyone can create an admin account.

### Example

```bash
# login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "yourpassword"}'

# list events
curl http://localhost:8000/api/events/
```

---

## Screenshots

### Home
![Home](docs/screenshots/home.png)

### Event categories
![Categories](docs/screenshots/categories.png)

### Featured events
![Featured events](docs/screenshots/featured-events.png)

### Explore events (search + filter)
![Explore events](docs/screenshots/explore-events.png)

### Login (User / Admin)
![Login](docs/screenshots/login.png)

### Admin dashboard
![Admin dashboard](docs/screenshots/admin-dashboard.png)

### Registered users (admin)
![Registered users](docs/screenshots/registered-users.png)

### Swagger API docs
![API docs](docs/screenshots/api-docs.png)

---

## My Usage of AI

I used AI (Claude) as a **pair-programming and learning assistant**, not as a replacement for understanding the code. I reviewed, ran and tested everything it produced.

**Where AI helped**
- **Planning** — breaking the idea into entities (User, Event, Booking) and API endpoints
- **Test ideas** — suggesting edge cases for pytest (duplicate users, expired tokens, role checks)
- **Boilerplate** — Pydantic schemas, SQLAlchemy models, dependency functions
- **Debugging** — explaining error messages and tracebacks (CORS, DB connection, JWT errors)
- **Documentation** — drafting this README and API descriptions

**What I did myself**
- Wrote the failing tests first and decided what "done" means for each feature
- Designed the UI and database structure and made the final decisions
- Reviewed every AI suggestion, rejected or rewrote what didn't fit, and ran the full test suite before committing

**Lessons learned**
- AI output can look correct but be subtly wrong, so tests are what I trust, not the AI
- Specific prompts (with the error message, code and expected behaviour) gave much better answers than vague ones

> Edit this section so it honestly reflects how you actually used AI — add the tools, prompts or examples you used.

---

## License

MIT — see `LICENSE` (add one if you plan to open-source this).
