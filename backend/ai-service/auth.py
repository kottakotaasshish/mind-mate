# auth.py
from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from jose import jwt, JWTError
from passlib.context import CryptContext
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv

load_dotenv()   # 🚀 FIX: Load .env variables

from database import SessionLocal
from models import User
from schemas import SignupRequest, LoginRequest, TokenResponse

router = APIRouter()

SECRET = os.getenv("JWT_SECRET")
ALGO = os.getenv("JWT_ALGORITHM")

print("🔐 JWT SECRET USED:", SECRET)
print("🔐 JWT ALGO USED:", ALGO)

pwd = CryptContext(schemes=["pbkdf2_sha256"], deprecated="auto")
security = HTTPBearer()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_current_user(
    creds: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):
    token = creds.credentials
    print("➡️ Incoming Token:", token)

    print("🔐 SECRET used to VERIFY:", SECRET)
    print("🔐 ALGO used to VERIFY:", ALGO)
    print("🔐 TOKEN received:", token)

    try:
        payload = jwt.decode(token, SECRET, algorithms=[ALGO])
        user_id = payload.get("sub")

        if not user_id:
            raise HTTPException(401, "Invalid token")

        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(401, "User not found")

        return user

    except JWTError as e:
        print("JWT ERROR:", e)
        raise HTTPException(401, "Invalid or expired token")


@router.post("/signup", response_model=TokenResponse)
def signup(data: SignupRequest, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == data.email).first():
        raise HTTPException(400, "Email already exists")

    hashed = pwd.hash(data.password)

    user = User(username=data.username, email=data.email, password_hash=hashed)
    db.add(user)
    db.commit()
    db.refresh(user)

    token = jwt.encode(
        {"sub": str(user.id), "exp": datetime.utcnow() + timedelta(days=30)},
        SECRET,
        algorithm=ALGO,
    )
    print("🔐 SECRET used to SIGN:", SECRET)
    print("🔐 ALGO used to SIGN:", ALGO)

    return {"access_token": token}


@router.post("/login", response_model=TokenResponse)
def login(data: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == data.email).first()
    if not user:
        raise HTTPException(401, "Invalid credentials")

    if not pwd.verify(data.password, user.password_hash):
        raise HTTPException(401, "Invalid credentials")

    token = jwt.encode(
        {"sub": str(user.id), "exp": datetime.utcnow() + timedelta(days=30)},
        SECRET,
        algorithm=ALGO,
    )

    print("🔐 SECRET used to SIGN:", SECRET)
    print("🔐 ALGO used to SIGN:", ALGO)

    return {"access_token": token}

