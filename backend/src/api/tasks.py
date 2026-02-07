from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from typing import List
from uuid import UUID

from backend.src.database import get_session
from backend.src.models.models import Task, User
from backend.src.auth.dependencies import get_current_user
import backend.src.services.task_service as task_service # Import the task service

from pydantic import BaseModel

class TaskCreate(BaseModel):
    title: str
    description: str | None = None

class TaskUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    completed: bool | None = None

class TaskResponse(BaseModel):
    id: UUID
    title: str
    description: str | None = None
    completed: bool
    owner_id: UUID

task_router = APIRouter(prefix="/api/tasks", tags=["tasks"])

@task_router.post("/", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
def create_task(
    task_create: TaskCreate, 
    current_user: User = Depends(get_current_user), 
    session: Session = Depends(get_session)
):
    db_task = task_service.create_task(
        session, 
        title=task_create.title, 
        description=task_create.description, 
        owner_id=current_user.user_id
    )
    return TaskResponse(
        id=db_task.id, 
        title=db_task.title, 
        description=db_task.description, 
        completed=db_task.completed, 
        owner_id=db_task.owner_id
    )

@task_router.get("/", response_model=List[TaskResponse])
def get_tasks(
    current_user: User = Depends(get_current_user), 
    session: Session = Depends(get_session)
):
    tasks = task_service.get_all_tasks(session, current_user.user_id)
    return [
        TaskResponse(
            id=task.id, 
            title=task.title, 
            description=task.description, 
            completed=task.completed, 
            owner_id=task.owner_id
        ) for task in tasks
    ]

@task_router.get("/{task_id}", response_model=TaskResponse)
def get_task(
    task_id: UUID, 
    current_user: User = Depends(get_current_user), 
    session: Session = Depends(get_session)
):
    task = task_service.get_task_by_id(session, task_id, current_user.user_id)
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    return TaskResponse(
        id=task.id, 
        title=task.title, 
        description=task.description, 
        completed=task.completed, 
        owner_id=task.owner_id
    )

@task_router.put("/{task_id}", response_model=TaskResponse)
def update_task(
    task_id: UUID, 
    task_update: TaskUpdate, 
    current_user: User = Depends(get_current_user), 
    session: Session = Depends(get_session)
):
    task = task_service.get_task_by_id(session, task_id, current_user.user_id)
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    
    updated_task = task_service.update_task(
        session, 
        task, 
        title=task_update.title, 
        description=task_update.description, 
        completed=task_update.completed
    )
    return TaskResponse(
        id=updated_task.id, 
        title=updated_task.title, 
        description=updated_task.description, 
        completed=updated_task.completed, 
        owner_id=updated_task.owner_id
    )

@task_router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(
    task_id: UUID, 
    current_user: User = Depends(get_current_user), 
    session: Session = Depends(get_session)
):
    task = task_service.get_task_by_id(session, task_id, current_user.user_id)
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    
    task_service.delete_task(session, task)
    return 

@task_router.patch("/{task_id}/complete", response_model=TaskResponse)
def complete_task(
    task_id: UUID, 
    current_user: User = Depends(get_current_user), 
    session: Session = Depends(get_session)
):
    task = task_service.get_task_by_id(session, task_id, current_user.user_id)
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    
    updated_task = task_service.update_task(session, task, completed=True)
    return TaskResponse(
        id=updated_task.id, 
        title=updated_task.title, 
        description=updated_task.description, 
        completed=updated_task.completed, 
        owner_id=updated_task.owner_id
    )
