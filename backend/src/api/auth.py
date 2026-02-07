from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlmodel import Session, select
from passlib.context import CryptContext

from backend.src.database import get_session
from backend.src.models.models import User
from backend.src.auth.auth import create_access_token
from backend.src.auth.dependencies import get_current_user # will be used later for protected routes

from pydantic import BaseModel
from datetime import timedelta

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

class UserCreate(BaseModel):
    username: str
    password: str
    email: str | None = None

class UserResponse(BaseModel):
    user_id: str
    username: str
    email: str | None = None

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

auth_router = APIRouter(prefix="/auth", tags=["auth"])

def get_password_hash(password):
    return pwd_context.hash(password)

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

@auth_router.post("/register", response_model=UserResponse)
def register_user(user: UserCreate, session: Session = Depends(get_session)):
    hashed_password = get_password_hash(user.password)
    db_user = User(username=user.username, hashed_password=hashed_password, email=user.email)
    
    session.add(db_user)
    session.commit()
    session.refresh(db_user)
    
    return UserResponse(user_id=str(db_user.user_id), username=db_user.username, email=db_user.email)

@auth_router.post("/login", response_model=Token)
async def login_for_access_token(
    form_data: OAuth2PasswordRequestForm = Depends(), session: Session = Depends(get_session)
):
    user = session.exec(select(User).where(User.username == form_data.username)).first()
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=30) # ACCESS_TOKEN_EXPIRE_MINUTES from auth.py
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}
