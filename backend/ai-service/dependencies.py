# dependencies.py
from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer
from auth import decode_token

bearer = HTTPBearer()


def get_current_user(token: str = Depends(bearer)):
    jwt_token = token.credentials
    user_id = decode_token(jwt_token)
    return user_id
