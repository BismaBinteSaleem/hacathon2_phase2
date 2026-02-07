from sqlmodel import Session, select
from passlib.context import CryptContext

from backend.src.models.models import User
from backend.src.api.auth import get_password_hash # Reusing password hashing function

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def create_user(session: Session, username: str, password: str, email: str | None = None):
    hashed_password = get_password_hash(password)
    user = User(username=username, hashed_password=hashed_password, email=email)
    session.add(user)
    session.commit()
    session.refresh(user)
    return user

def get_user_by_username(session: Session, username: str):
    return session.exec(select(User).where(User.username == username)).first()

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)
