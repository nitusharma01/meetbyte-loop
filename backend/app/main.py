from fastapi import FastAPI
from .database import Base, engine
from . import models
from .auth import router as auth_router
from .events import router as events_router
from .bookings import router as bookings_router

app = FastAPI()
Base.metadata.create_all(bind=engine)
app.include_router(auth_router)
app.include_router(events_router)
app.include_router(bookings_router)

@app.get("/")
def home():
    return {"message": "Welcome to MeetbyteLoop"}