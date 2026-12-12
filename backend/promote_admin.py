from app.database import SessionLocal
from app.models import User

db = SessionLocal()

email = input("Enter your registered email: ")

user = db.query(User).filter(User.email == email).first()

if user:
    user.role = "admin"
    db.commit()
    print("User successfully promoted to ADMIN!")
else:
    print("User not found!")

db.close()