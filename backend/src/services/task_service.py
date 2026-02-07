from uuid import UUID
from sqlmodel import Session, select

from backend.src.models.models import Task, User

def create_task(session: Session, title: str, owner_id: UUID, description: str | None = None):
    db_task = Task(title=title, description=description, owner_id=owner_id)
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task

def get_task_by_id(session: Session, task_id: UUID, owner_id: UUID):
    return session.exec(select(Task).where(Task.id == task_id, Task.owner_id == owner_id)).first()

def get_all_tasks(session: Session, owner_id: UUID):
    return session.exec(select(Task).where(Task.owner_id == owner_id)).all()

def update_task(session: Session, db_task: Task, title: str | None = None, description: str | None = None, completed: bool | None = None):
    if title is not None:
        db_task.title = title
    if description is not None:
        db_task.description = description
    if completed is not None:
        db_task.completed = completed
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task

def delete_task(session: Session, db_task: Task):
    session.delete(db_task)
    session.commit()
