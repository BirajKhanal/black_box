# app/deps.py
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from backend.security import decode_token
from crud import get_user_by_username

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/token")

async def get_current_user(token: str = Depends(oauth2_scheme)):
    payload = decode_token(token)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid auth token")
    username = payload.get("sub")
    if not username:
        raise HTTPException(status_code=401, detail="Invalid token payload")
    user = await get_user_by_username(username)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return {"user": user, "role": payload.get("role")}

def require_role(required: str):
    async def role_dep(current = Depends(get_current_user)):
        role = current["role"]
        if role != required and role != "admin":
            raise HTTPException(status_code=403, detail="Insufficient permissions")
        return current["user"]
    return role_dep