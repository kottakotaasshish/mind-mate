# analytics.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
from schemas import AnalyzeRequest
from openai import OpenAI
import os

router = APIRouter(prefix="/analytics", tags=["Analytics"])

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/analyze")
def analyze(req: AnalyzeRequest, db: Session = Depends(get_db)):
    text = req.text.strip()

    if not text:
        raise HTTPException(status_code=400, detail="Text cannot be empty")

    try:
        ai = client.responses.create(
            model="gpt-4o-mini",
            input=f"Give emotional analysis for: {text}",
            max_output_tokens=100,
        )
        reply = ai.output_text

        return {
            "emotion": "analysis",
            "confidence": 0.9,
            "scores": {"joy": 1, "fear": 0, "anger": 0, "sadness": 0, "neutral": 0},
            "raw": reply,
        }

    except Exception as e:
        raise HTTPException(500, f"OpenAI error: {e}")
