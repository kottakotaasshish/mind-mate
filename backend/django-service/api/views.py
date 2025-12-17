from django.http import JsonResponse
from django.contrib.auth.models import User
from django.views.decorators.csrf import csrf_exempt
from django.conf import settings
from django.contrib.auth import authenticate
from django.utils.timezone import now
from django.shortcuts import get_object_or_404
from datetime import timedelta
import jwt
import json
import requests

from .models import ChatSession, ChatMessage

AI_BASE = "http://127.0.0.1:5000"  # FastAPI URL


def health(request):
    return JsonResponse({"status": "ok"})


# ----------------------------
# JWT Token Helper
# ----------------------------
def create_token(user):
    payload = {
        "id": user.id,
        "username": user.username,
        "exp": now() + timedelta(days=7),
    }
    return jwt.encode(payload, settings.SECRET_KEY, algorithm="HS256")


# ----------------------------
# Auth: Signup
# ----------------------------
@csrf_exempt
def signup(request):
    data = json.loads(request.body)
    username = data["username"]
    email = data["email"]
    password = data["password"]

    # Check user exists
    if User.objects.filter(username=username).exists():
        return JsonResponse({"error": "Username already exists"}, status=400)

    # Create user
    User.objects.create_user(username=username, email=email, password=password)

    # Do NOT return token (frontend redirects to login)
    return JsonResponse({"message": "Account created successfully"}, status=201)


# ----------------------------
# Auth: Login
# ----------------------------
@csrf_exempt
def login(request):
    data = json.loads(request.body)
    username = data["username"]
    password = data["password"]

    user = authenticate(username=username, password=password)

    if not user:
        return JsonResponse({"error": "Invalid credentials"}, status=400)

    token = create_token(user)
    return JsonResponse({"message": "Login successful", "token": token})


# ----------------------------
# Helper: Get user from token
# ----------------------------
def get_user_from_request(request):
    token = request.headers.get("Authorization", "").replace("Bearer ", "")
    try:
        decoded = jwt.decode(token, settings.SECRET_KEY, algorithms=["HS256"])
        return User.objects.get(id=decoded["id"])
    except Exception:
        return None


# ----------------------------
# List user's chats
# ----------------------------
def chats_list(request):
    user = get_user_from_request(request)
    if not user:
        return JsonResponse({"error": "Unauthorized"}, status=401)

    chats = ChatSession.objects.filter(user=user).order_by("-created_at")
    return JsonResponse({
        "chats": [
            {"id": c.id, "title": c.title, "created_at": c.created_at}
            for c in chats
        ]
    })


# ----------------------------
# Create new chat
# ----------------------------
@csrf_exempt
def new_chat(request):
    user = get_user_from_request(request)
    if not user:
        return JsonResponse({"error": "Unauthorized"}, status=401)

    chat = ChatSession.objects.create(user=user, title="New Chat")
    return JsonResponse({"id": chat.id, "title": chat.title})


# ----------------------------
# Get messages from a chat
# ----------------------------
def chat_messages(request, chat_id):
    user = get_user_from_request(request)
    if not user:
        return JsonResponse({"error": "Unauthorized"}, status=401)

    chat = get_object_or_404(ChatSession, id=chat_id, user=user)

    return JsonResponse({
        "messages": [
            {"role": m.role, "text": m.text, "ts": m.timestamp}
            for m in chat.messages.order_by("timestamp")
        ]
    })


# ----------------------------
# Clear chat
# ----------------------------
@csrf_exempt
def clear_chat(request, chat_id):
    user = get_user_from_request(request)
    if not user:
        return JsonResponse({"error": "Unauthorized"}, status=401)

    chat = get_object_or_404(ChatSession, id=chat_id, user=user)
    chat.messages.all().delete()

    return JsonResponse({"message": "Chat cleared"})


# ----------------------------
# Send message to AI + store in DB
# ----------------------------
@csrf_exempt
def send_message(request, chat_id):
    user = get_user_from_request(request)
    if not user:
        return JsonResponse({"error": "Unauthorized"}, status=401)

    chat = get_object_or_404(ChatSession, id=chat_id, user=user)
    data = json.loads(request.body)
    text = data["text"]

    # Store user message
    ChatMessage.objects.create(session=chat, role="user", text=text)

    # Call FastAPI AI
    ai_response = requests.post(f"{AI_BASE}/chat", json={
        "text": text,
        "session_id": str(chat_id)
    }).json()

    reply = ai_response["reply"]

    # Store assistant message
    ChatMessage.objects.create(session=chat, role="assistant", text=reply)

    return JsonResponse({"reply": reply})
