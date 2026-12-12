from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from .database import get_db
from .models import Event
from .schemas import EventCreate, EventUpdate
from .auth import get_current_admin
from datetime import date



router = APIRouter(
    prefix="/api/events",
    tags=["Events"]
)

# Create Event
@router.post("/", status_code=201)
def create_event(
    event_data: EventCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_admin)
):
    # Check duplicate event code
    existing_event = db.query(Event).filter(
        Event.event_code == event_data.event_code
    ).first()

    if existing_event:
        raise HTTPException(
            status_code=400,
            detail="Event code already exists"
        )

    # Check duplicate event details
    duplicate_event = db.query(Event).filter(
        Event.name == event_data.name,
        Event.venue == event_data.venue,
        Event.date_time == event_data.date_time
    ).first()

    if duplicate_event:
        raise HTTPException(
            status_code=400,
            detail="This event already exists"
        )

    new_event = Event(**event_data.model_dump())

    db.add(new_event)
    db.commit()
    db.refresh(new_event)

    return {
        "id": new_event.id,
        "message": "Event created successfully"
    }

# View All Events
@router.get("/")
def get_events(
    name: str = None,
    category: str = None,
    venue: str = None,
    event_date: date = None,
    db: Session = Depends(get_db),
):
    query = db.query(Event)

    if name:
        query = query.filter(Event.name.ilike(f"%{name}%"))

    if category:
        query = query.filter(Event.category.ilike(f"%{category}%"))

    if venue:
        query = query.filter(Event.venue.ilike(f"%{venue}%"))

    if event_date:
        query = query.filter(
            Event.date_time >= event_date,
            Event.date_time < date.fromordinal(event_date.toordinal() + 1)
        )

    return query.all()


# View Single Event
@router.get("/{event_id}")
def get_event(
    event_id: int,
    db: Session = Depends(get_db)
):
    event = db.query(Event).filter(Event.id == event_id).first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    return event


# Update Event
@router.put("/{event_id}")
def update_event(
    event_id: int,
    event_data: EventUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_admin)
):
    event = db.query(Event).filter(Event.id == event_id).first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    for key, value in event_data.model_dump().items():
        setattr(event, key, value)

    db.commit()
    db.refresh(event)

    return {
        "message": "Event updated successfully",
        "id": event.id
    }


# Delete Event
@router.delete("/{event_id}", status_code=204)
def delete_event(
    event_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_admin)
):
    event = db.query(Event).filter(Event.id == event_id).first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    db.delete(event)
    db.commit()