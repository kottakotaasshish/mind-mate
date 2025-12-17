# main.py
import logging
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv   # ⭐ NEW

# Load environment variables FIRST
load_dotenv()    # ⭐ CRITICAL FIX

from database import engine
import models
from auth import router as auth_routes
from chat import router as chat_routes
from analytics import router as analytics_routes

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("mindmate")


def log_startup_info():
    logger.info("🔥 Starting MindMate Backend...")

    logger.info("🧱 Creating database tables...")
    models.Base.metadata.create_all(bind=engine)
    logger.info("✅ Database tables ready.")

    openai_status = "LOADED" if os.getenv("OPENAI_API_KEY") else "MISSING"
    logger.info(f"🔑 OpenAI API Key: {openai_status}")

    logger.info(f"🔐 JWT_SECRET loaded: {os.getenv('JWT_SECRET') is not None}")
    logger.info(f"🔐 JWT_ALGORITHM: {os.getenv('JWT_ALGORITHM')}")


app = FastAPI(
    title="MindMate AI Backend",
    description="Secure MindMate backend with JWT auth + AI chat + session history",
    version="1.0.0"
)


@app.on_event("startup")
async def startup_event():
    log_startup_info()


# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)

# Register routes
app.include_router(auth_routes, prefix="/auth", tags=["Authentication"])
app.include_router(chat_routes, prefix="/chat", tags=["Chat"])
app.include_router(analytics_routes, prefix="/analytics", tags=["Analytics"])

logger.info("🚀 MindMate backend loaded.")
