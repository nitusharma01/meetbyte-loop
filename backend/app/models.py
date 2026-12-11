from sqlalchemy import Column, Integer, String, Float, ForeignKey
from .database import Base
from sqlalchemy import DateTime
from datetime import datetime , timezone

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String)
    email = Column(String, unique=True)
    password = Column(String)
    role = Column(String, default="user")

class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    event_code = Column(String, unique=True)
    name = Column(String)
    venue = Column(String)
    category = Column(String)
    date_time = Column(DateTime)
    ticket_price = Column(Float)
    available_seats = Column(Integer)

class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    event_id = Column(Integer, ForeignKey("events.id"))
    tickets = Column(Integer)
    total_price = Column(Float)
    status = Column(String, default="confirmed")
    ticket_price_at_booking = Column(Float)
    booked_at = Column(DateTime, default=datetime.now(timezone.utc))