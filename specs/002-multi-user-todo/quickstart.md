# Quickstart Guide: Multi-User Todo Web Application

**Feature**: 002-multi-user-todo
**Date**: 2026-02-07

This guide provides instructions to quickly set up and run the Multi-User Todo Web Application.

## Prerequisites

Before you begin, ensure you have the following installed:

-   **Python 3.x**: For the FastAPI backend.
-   **Node.js (LTS)**: For the Next.js frontend.
-   **pnpm**: Recommended package manager for frontend. `npm install -g pnpm`
-   **Docker / Docker Compose (Optional but Recommended)**: For easily running Neon Serverless PostgreSQL locally (or use a remote instance).
-   **Git**: For cloning the repository.
-   **Better Auth**: Ensure you have access to a Better Auth instance or configuration for JWT generation.

## Setup

1.  **Clone the Repository**:
    ```bash
    git clone [repository_url]
    cd [repository_name]
    ```

2.  **Backend Setup**:
    ```bash
    cd backend
    python -m venv .venv
    ./.venv/Scripts/activate # On Windows
    source ./.venv/bin/activate # On Linux/macOS
    pip install -r requirements.txt
    ```
    Configure environment variables for the backend, including `DATABASE_URL` for Neon PostgreSQL and `JWT_SECRET_KEY` for authentication. (Refer to `.env.example` in the backend directory for required variables).

3.  **Frontend Setup**:
    ```bash
    cd frontend
    pnpm install
    ```
    Configure environment variables for the frontend, including `NEXT_PUBLIC_API_URL` pointing to your backend, and `NEXT_PUBLIC_JWT_SECRET_KEY`. (Refer to `.env.local.example` in the frontend directory for required variables).

## Running the Application

### 1. Start the Database (Neon Serverless PostgreSQL)

If running locally with Docker:
```bash
docker-compose up -d postgres
```
Ensure your `DATABASE_URL` environment variable points to this instance or your remote Neon instance.

### 2. Start the Backend API

```bash
cd backend
./.venv/Scripts/activate # or source ./.venv/bin/activate
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
The backend API will be available at `http://localhost:8000`.

### 3. Start the Frontend Application

```bash
cd frontend
pnpm dev
```
The frontend application will be available at `http://localhost:3000`.

## Usage

1.  Open your browser and navigate to `http://localhost:3000`.
2.  Sign up for a new user account.
3.  Log in with your credentials.
4.  Start creating, managing, and completing your todo tasks!

---
**Note**: This quickstart guide assumes default configurations. Adjust paths and commands as necessary for your environment.
