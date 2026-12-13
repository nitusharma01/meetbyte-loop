# MeetbyteLoop

### Discover. Connect. Grow.

MeetbyteLoop is a full-stack event discovery and ticket booking platform. It allows users to explore technology events, view event details, book tickets, manage their bookings, and cancel reservations. It also provides administrative functionality for managing events.

---

## Features

### User Features
- User registration and login.
- JWT-based authentication.
- Browse and explore technology events.
- View event details, venue, date, and ticket price.
- Book tickets for available events.
- View personal bookings.
- Cancel bookings.
- View booking status and total price.

### Admin Features
- Admin dashboard.
- Add and manage events.
- Manage event information and seat availability.

### Booking Functionality
- Ticket quantity must be greater than zero.
- Booking is not allowed for expired events.
- Booking is not allowed when sufficient seats are unavailable.
- Total price is calculated using ticket price and ticket quantity.
- Ticket price at the time of booking is stored.
- Users can cancel only their own bookings.
- A booking cannot be cancelled more than once.
- Available seats are restored after cancellation.

---

## Technology Stack

### Frontend
- React.js
- JavaScript
- Vite
- HTML5
- CSS3
- Tailwind CSS

### Backend
- Python
- FastAPI
- SQLAlchemy
- Pydantic
- JWT Authentication
- Argon2 Password Hashing

### Database
- SQLite (default)
- PostgreSQL (optional)

### Testing
- Pytest
- Vitest
- React Testing Library

---

## Project Structure

```text
meetbyte-loop/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── admin.py
│   │   ├── auth.py
│   │   ├── bookings.py
│   │   ├── database.py
│   │   ├── events.py
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   └── security.py
│   │
│   ├── tests/
│   │   ├── __init__.py
│   │   ├── test_auth.py
│   │   ├── test_bookings.py
│   │   └── test_events.py
│   │
│   └── promote_admin.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── css/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/
│   │   └── test/
│   │
│   └── package.json
│
├── prompts/
├── screenshots/
├── README.md
├── requirements.txt
└── test-report.md
```

---

## Getting Started

### Prerequisites
- Python 3.10 or above
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/nitusharma01/meetbyte-loop.git
cd meetbyte-loop
```

### 2. Backend Setup

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend server:

```bash
cd backend
uvicorn app.main:app --reload
```

Backend URL: `http://localhost:8000`

API Documentation (Swagger): `http://localhost:8000/docs`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

---

## Database Configuration

MeetbyteLoop uses SQLite as its default database.

Default SQLite configuration:

```text
sqlite:///./meetbyte.db
```

The database connection can be configured through the `DATABASE_URL` environment variable. PostgreSQL is also supported through a PostgreSQL connection URL.

---

## API Endpoints

### Booking APIs

All booking endpoints require user authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings/` | Create a booking |
| GET | `/api/bookings/` | Get the current user's bookings |
| DELETE | `/api/bookings/{booking_id}` | Cancel a booking |

### Booking Request Example

```json
{
  "event_id": 1,
  "tickets": 2
}
```

### Booking Response Example

```json
{
  "id": 1,
  "event_id": 1,
  "tickets": 2,
  "total_price": 1000,
  "status": "confirmed"
}
```

---

## Screenshots

### Home Page
![Home Page](screenshots/Home.png)

### Events
![Events](screenshots/Events.png)

### Login
![Login](screenshots/Login.png)

### Register
![Register](screenshots/Register.png)

### Book Event
![Book Event](screenshots/Book_Event.png)

### My Bookings
![My Bookings](screenshots/My_Booking.png)

### Admin Dashboard
![Admin Dashboard](screenshots/Admin_Dashboard.png)

### Add Event
![Add Event](screenshots/Add_Event.png)

---

## Testing

### Backend Testing

**Testing Framework:** Pytest

Run from the project root:

```bash
python -m pytest backend/tests -v
```

**Reported Result:** 18 tests passed.

### Frontend Testing

**Testing Tools:** Vitest and React Testing Library

Run from the frontend directory:

```bash
npm run test -- --run
```

**Reported Result:** 12 tests passed.

### Overall Test Summary

| Component | Tests Passed |
|---|---:|
| Backend | 18 |
| Frontend | 12 |
| **Total** | **30** |

For more details, refer to [test-report.md](test-report.md).

---

## Test-Driven Development

The project followed the Test-Driven Development (TDD) approach:

- **Red:** Write tests first and observe failures.
- **Green:** Implement the required functionality to make the tests pass.
- **Refactor:** Improve code structure while keeping the tests passing.

---

## Demo Video

[Watch MeetbyteLoop Demo](https://youtu.be/Eq-KPIjw188)

---

## My AI Usage

**AI Tool Used:** ChatGPT

ChatGPT was used as an AI assistance tool during the development of MeetbyteLoop.

It helped with:
- Understanding technical concepts and development approaches.
- Discussing application structure and implementation ideas.
- Debugging errors and understanding possible solutions.
- Reviewing code and improving documentation.
- Preparing and organizing project documentation.

### Reflection

Using AI helped me understand development challenges, explore possible solutions, and improve my workflow. I reviewed and tested the implementation while building the project and used AI as an assistance tool throughout development.

---

## Author

**Nitu Sharma**

- GitHub: [nitusharma01](https://github.com/nitusharma01)
- LinkedIn: [Nitu Sharma](https://linkedin.com/in/nitu-sharma-77535533a)

---

## License

No license has been specified yet.
```