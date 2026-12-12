from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel

from .database import get_db
from .models import Booking, Event
from .auth import get_current_user
from datetime import datetime
from zoneinfo import ZoneInfo

router = APIRouter(
    prefix="/api/bookings",
    tags=["Bookings"]
)


class BookingCreate(BaseModel):
    event_id: int
    tickets: int


@router.post("/", status_code=201)
def create_booking(
    booking_data: BookingCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if booking_data.tickets <= 0:
        raise HTTPException(
            status_code=400,
            detail="Tickets must be greater than zero"
        )

    event = db.query(Event).filter(
        Event.id == booking_data.event_id
    ).first()

    if not event:
        raise HTTPException(
            status_code=404,
            detail="Event not found"
        )
    current_time = datetime.now(ZoneInfo("Asia/Kolkata"))

    event_date = event.date_time

    if event_date.tzinfo is None:
        event_date = event_date.replace(
            tzinfo=ZoneInfo("Asia/Kolkata")
        )

    if event_date <= current_time:
        raise HTTPException(
            status_code=400,
            detail="This event has expired. Booking is closed."
        )

    

    if event.available_seats < booking_data.tickets:
        raise HTTPException(
            status_code=400,
            detail="Not enough seats available"
        )

    total_price = event.ticket_price * booking_data.tickets

    booking = Booking(
        user_id=current_user.id,
        event_id=event.id,
        tickets=booking_data.tickets,
        total_price=total_price,
        ticket_price_at_booking=event.ticket_price,
        status="confirmed"
    )

    event.available_seats -= booking_data.tickets

    db.add(booking)
    db.commit()
    db.refresh(booking)

    return {
        "id": booking.id,
        "event_id": booking.event_id,
        "tickets": booking.tickets,
        "total_price": booking.total_price,
        "status": booking.status
    }

@router.get("/")
def get_my_bookings(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    bookings = (
        db.query(Booking, Event)
        .join(Event, Booking.event_id == Event.id)
        .filter(Booking.user_id == current_user.id)
        .all()
    )

    return [
        {
            "id": booking.id,
            "event_id": event.id,
            "event_name": event.name,
            "category": event.category,
            "venue": event.venue,
            "date_time": event.date_time,
            "tickets": booking.tickets,
            "total_price": booking.total_price,
            "status": booking.status
        }
        for booking, event in bookings
    ]


@router.delete("/{booking_id}")
def cancel_booking(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    booking = db.query(Booking).filter(
        Booking.id == booking_id,
        Booking.user_id == current_user.id
    ).first()

    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")

    if booking.status == "cancelled":
        raise HTTPException(status_code=400, detail="Booking already cancelled")

    event = db.query(Event).filter(Event.id == booking.event_id).first()

    booking.status = "cancelled"
    event.available_seats += booking.tickets

    db.commit()

    return {
        "message": "Booking cancelled successfully",
        "status": booking.status
    }