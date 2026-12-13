from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from .database import get_db
from .models import User, Event, Booking
from .auth import get_current_admin


router = APIRouter(
    prefix="/api/admin",
    tags=["Admin"]
)


@router.get("/stats")
def get_admin_stats(
    db: Session = Depends(get_db),
    current_admin=Depends(get_current_admin)
):
    total_users = db.query(User).count()
    total_events = db.query(Event).count()
    total_bookings = db.query(Booking).count()

    return {
        "total_users": total_users,
        "total_events": total_events,
        "total_bookings": total_bookings
    }
@router.get("/bookings")
def get_all_bookings(
    db: Session = Depends(get_db),
    current_admin=Depends(get_current_admin)
):
    bookings = (
        db.query(
            Booking.id,
            User.username,
            User.email,
            Event.name.label("event_name"),
            Booking.event_id,
            Booking.tickets,
            Booking.total_price,
            Booking.status,
            Booking.booked_at
        )
        .join(User, Booking.user_id == User.id)
        .outerjoin(Event, Booking.event_id == Event.id)
        .order_by(Booking.booked_at.desc())
        .all()
    )

    return [
        {
            "booking_id": b.id,
            "username": b.username,
            "email": b.email,
            "event_name": b.event_name or f"Deleted Event (ID: {b.event_id})",
            "tickets": b.tickets,
            "total_price": b.total_price,
            "status": b.status,
            "booked_at": b.booked_at
        }
        for b in bookings
    ]

@router.get("/users")
def get_all_users(
    db: Session = Depends(get_db),
    current_admin=Depends(get_current_admin)
):
    users = db.query(User).order_by(User.id.desc()).all()

    return [
        {
            "user_id": user.id,
            "username": user.username,
            "email": user.email,
            "role": user.role
        }
        for user in users
    ]