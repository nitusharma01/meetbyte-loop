from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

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