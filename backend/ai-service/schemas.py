from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class SignupRequest(BaseModel):
    username: str
    email: str
    password: str


class LoginRequest(BaseModel):
    email: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class MessageCreate(BaseModel):
    text: str
    session_id: Optional[int] = None


class MessageResponse(BaseModel):
    id: int
    role: str
    text: str
    timestamp: datetime

    class Config:
        from_attributes = True


class SessionResponse(BaseModel):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class FullSession(BaseModel):
    session: SessionResponse
    messages: List[MessageResponse]


class AnalyzeRequest(BaseModel):
    text: str
