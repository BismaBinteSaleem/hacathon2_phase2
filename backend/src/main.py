from fastapi import FastAPI, HTTPException, Request, status
from fastapi.responses import JSONResponse
from sqlmodel import SQLModel
from backend.src.database import engine
from backend.src.api.auth import auth_router # Import the auth router
from backend.src.api.tasks import task_router # Import the tasks router

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

app = FastAPI()

# Include the auth router
app.include_router(auth_router)
# Include the tasks router
app.include_router(task_router)

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"message": exc.detail},
    )

@app.exception_handler(Exception)
async def generic_exception_handler(request: Request, exc: Exception):
    # Log the exception for debugging purposes
    print(f"An unexpected error occurred: {exc}")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"message": "Internal server error"},
    )

@app.get("/")
def read_root():
    return {"Hello": "World"}
