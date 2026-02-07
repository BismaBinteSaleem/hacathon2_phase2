# Backend API & Data Persistence (Core Logic Spec)

## Purpose
Implement a secure, RESTful task management backend with persistent storage and strict user-level data isolation.

## Scope
- FastAPI application
- SQLModel ORM models
- Neon Serverless PostgreSQL integration
- REST API endpoints (CRUD + completion toggle)
- Ownership enforcement on every operation

## Key Responsibilities
- Database schema for users & tasks
- Task CRUD endpoints:
    - List
    - Create
    - Read
    - Update
    - Delete
    - Complete toggle
- Filter all queries by authenticated user ID
- Prevent cross-user access at query level
- Proper HTTP status codes & error handling

## Dependencies
- Requires Spec 1 JWT verification to be complete
- Uses authenticated user identity from middleware
