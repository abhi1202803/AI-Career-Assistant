from datetime import datetime
from fastapi import HTTPException, status
from app.utils.db import get_database
from app.models.user import UserCreate, UserInDB
from app.utils.security import get_password_hash, verify_password

async def create_user(user: UserCreate):
    db = get_database()
    
    # Check if user exists
    existing_user = await db.users.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    hashed_password = get_password_hash(user.password)
    user_in_db = UserInDB(
        **user.model_dump(),
        hashed_password=hashed_password,
        created_at=datetime.utcnow()
    )
    
    new_user = await db.users.insert_one(user_in_db.model_dump())
    created_user = await db.users.find_one({"_id": new_user.inserted_id})
    return created_user

async def authenticate_user(email: str, password: str):
    db = get_database()
    user = await db.users.find_one({"email": email})
    if not user:
        return False
    if not verify_password(password, user["hashed_password"]):
        return False
    return user
