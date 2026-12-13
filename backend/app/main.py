import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import Base, engine
from . import models
from .auth import router as auth_router
from .events import router as events_router
from .bookings import router as bookings_router
from .admin import router as admin_router


app = FastAPI()

allowed_origins = os.getenv(
    "FRONTEND_URL",
    "http://localhost:5173"
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(auth_router)
app.include_router(events_router)
app.include_router(bookings_router)
app.include_router(admin_router)


@app.get("/")
def home():
    return {"message": "Welcome to MeetbyteLoop"}