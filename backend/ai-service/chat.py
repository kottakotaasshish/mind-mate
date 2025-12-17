from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from openai import OpenAI
import os

from database import SessionLocal
from models import ChatSession, ChatMessage
from schemas import MessageCreate
from auth import get_current_user

router = APIRouter()
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


WELCOME_MESSAGE = (
    "Hello! How can I assist you today?"
)


@router.post("/")
def chat_with_ai(
    payload: MessageCreate,
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    # -------------------------------------------
    # CREATE SESSION (with welcome message)
    # -------------------------------------------
    if not payload.session_id:
        new = ChatSession(user_id=user.id)
        db.add(new)
        db.commit()
        db.refresh(new)

        sid = new.id

        # Store welcome message
        welcome = ChatMessage(
            session_id=sid,
            role="assistant",
            text=WELCOME_MESSAGE
        )
        db.add(welcome)
        db.commit()

    else:
        sid = payload.session_id

    # -------------------------------------------
    # SAVE USER MESSAGE
    # -------------------------------------------
    db.add(ChatMessage(session_id=sid, role="user", text=payload.text))
    db.commit()

    # -------------------------------------------
    # AI RESPONSE
    # -------------------------------------------
    try:
        ai = client.responses.create(
            model="gpt-4o-mini",
            input=[{"role": "user", "content": payload.text}],
        )
        reply = ai.output_text.strip()
    except Exception as e:
        print("AI Error:", e)
        reply = "I'm having trouble responding right now."

    # -------------------------------------------
    # SAVE AI MESSAGE
    # -------------------------------------------
    db.add(ChatMessage(session_id=sid, role="assistant", text=reply))
    db.commit()

    return {"session_id": sid, "reply": reply}


@router.get("/sessions")
def get_sessions(user=Depends(get_current_user), db: Session = Depends(get_db)):
    return (
        db.query(ChatSession)
        .filter(ChatSession.user_id == user.id)
        .order_by(ChatSession.created_at.desc())
        .all()
    )


@router.get("/session/{sid}")
def get_session(sid: int, user=Depends(get_current_user), db: Session = Depends(get_db)):
    session = (
        db.query(ChatSession)
        .filter(ChatSession.id == sid, ChatSession.user_id == user.id)
        .first()
    )
    if not session:
        raise HTTPException(404)

    messages = (
        db.query(ChatMessage)
        .filter(ChatMessage.session_id == sid)
        .order_by(ChatMessage.timestamp.asc())
        .all()
    )

    return {"session": session, "messages": messages}
