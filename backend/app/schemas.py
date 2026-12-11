from pydantic import BaseModel, EmailStr
from datetime import datetime
from pydantic import BaseModel


class UserRegister(BaseModel):
    username: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str  

class EventCreate(BaseModel):
    event_code: str
    name: str
    venue: str
    category: str
    date_time: datetime
    ticket_price: float
    available_seats: int


class EventUpdate(BaseModel):
    name: str
    venue: str
    category: str
    date_time: datetime
    ticket_price: float
    available_seats: int