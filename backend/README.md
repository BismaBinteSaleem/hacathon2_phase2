# Backend API (FastAPI)

This directory contains the FastAPI backend application for the Multi-User Todo Web Application.

## Setup

1.  **Navigate to the backend directory**:
    ```bash
    cd backend
    ```
2.  **Initialize Python virtual environment**:
    ```bash
    python -m venv .venv
    # On Windows
    ./.venv/Scripts/activate
    # On Linux/macOS
    source ./.venv/bin/activate
    ```
3.  **Install dependencies**:
    ```bash
    pip install -r requirements.txt
    ```
4.  **Environment Variables**:
    Create a `.env` file in this directory based on `.env.example` and configure your `DATABASE_URL` for Neon PostgreSQL and `JWT_SECRET_KEY`.

## Running the Application

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
The backend API will be available at `http://localhost:8000`.

## API Endpoints

Refer to the automatically generated OpenAPI documentation at `http://localhost:8000/docs` once the application is running.

## Further Information

For a complete setup and usage guide, refer to the main `quickstart.md` in the project root.
