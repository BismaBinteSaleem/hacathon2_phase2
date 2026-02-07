# REST API Contracts for Multi-User Todo Web Application

**Feature**: 002-multi-user-todo
**Date**: 2026-02-07
**Source**: `specs/002-multi-user-todo/spec.md`
**Base URL**: `/api/{user_id}`

## Authentication

All endpoints under `/api/{user_id}` require a valid JWT in the `Authorization: Bearer <token>` header.
- Requests without a valid JWT will receive a `401 Unauthorized` response.
- Requests with an invalid or expired JWT will receive a `401 Unauthorized` response.
- Task ownership is strictly enforced: a user can only access/modify their own tasks. Attempts to access/modify another user's task will result in `403 Forbidden` or `404 Not Found`.

## Endpoints

### 1. List User Tasks

- **GET /tasks**
- **Description**: Retrieves a list of all todo tasks for the authenticated user.
- **Request**:
    - **Path Parameters**:
        - `user_id` (UUID/Integer): The ID of the authenticated user. (Validated by JWT, not directly from URL in implementation)
    - **Headers**:
        - `Authorization: Bearer <JWT>` (Required)
- **Response**:
    - `200 OK`:
        ```json
        [
            {
                "id": "uuid-of-task-1",
                "title": "Buy groceries",
                "description": "Milk, eggs, bread",
                "completed": false,
                "owner_id": "uuid-of-user"
            },
            {
                "id": "uuid-of-task-2",
                "title": "Walk the dog",
                "description": null,
                "completed": true,
                "owner_id": "uuid-of-user"
            }
        ]
        ```
    - `401 Unauthorized`: If no valid JWT is provided.

### 2. Create New Task

- **POST /tasks**
- **Description**: Creates a new todo task for the authenticated user.
- **Request**:
    - **Path Parameters**:
        - `user_id` (UUID/Integer): The ID of the authenticated user.
    - **Headers**:
        - `Authorization: Bearer <JWT>` (Required)
    - **Body**: `application/json`
        ```json
        {
            "title": "New task title",
            "description": "Optional description for the task"
        }
        ```
- **Response**:
    - `201 Created`:
        ```json
        {
            "id": "uuid-of-new-task",
            "title": "New task title",
            "description": "Optional description for the task",
            "completed": false,
            "owner_id": "uuid-of-user"
        }
        ```
    - `400 Bad Request`: If request body is invalid (e.g., missing title).
    - `401 Unauthorized`: If no valid JWT is provided.

### 3. Get Single Task

- **GET /tasks/{id}**
- **Description**: Retrieves a specific todo task by its ID for the authenticated user.
- **Request**:
    - **Path Parameters**:
        - `user_id` (UUID/Integer): The ID of the authenticated user.
        - `id` (UUID/Integer): The ID of the task to retrieve.
    - **Headers**:
        - `Authorization: Bearer <JWT>` (Required)
- **Response**:
    - `200 OK`:
        ```json
        {
            "id": "uuid-of-task",
            "title": "Task title",
            "description": "Task description",
            "completed": false,
            "owner_id": "uuid-of-user"
        }
        ```
    - `401 Unauthorized`: If no valid JWT is provided.
    - `403 Forbidden`: If the task belongs to another user.
    - `404 Not Found`: If the task ID does not exist for the authenticated user.

### 4. Update Task

- **PUT /tasks/{id}**
- **Description**: Fully updates an existing todo task by its ID for the authenticated user.
- **Request**:
    - **Path Parameters**:
        - `user_id` (UUID/Integer): The ID of the authenticated user.
        - `id` (UUID/Integer): The ID of the task to update.
    - **Headers**:
        - `Authorization: Bearer <JWT>` (Required)
    - **Body**: `application/json`
        ```json
        {
            "title": "Updated task title",
            "description": "Updated description",
            "completed": true
        }
        ```
- **Response**:
    - `200 OK`:
        ```json
        {
            "id": "uuid-of-task",
            "title": "Updated task title",
            "description": "Updated description",
            "completed": true,
            "owner_id": "uuid-of-user"
        }
        ```
    - `400 Bad Request`: If request body is invalid.
    - `401 Unauthorized`: If no valid JWT is provided.
    - `403 Forbidden`: If the task belongs to another user.
    - `404 Not Found`: If the task ID does not exist for the authenticated user.

### 5. Delete Task

- **DELETE /tasks/{id}**
- **Description**: Deletes a specific todo task by its ID for the authenticated user.
- **Request**:
    - **Path Parameters**:
        - `user_id` (UUID/Integer): The ID of the authenticated user.
        - `id` (UUID/Integer): The ID of the task to delete.
    - **Headers**:
        - `Authorization: Bearer <JWT>` (Required)
- **Response**:
    - `204 No Content`: Task successfully deleted.
    - `401 Unauthorized`: If no valid JWT is provided.
    - `403 Forbidden`: If the task belongs to another user.
    - `404 Not Found`: If the task ID does not exist for the authenticated user.

### 6. Mark Task as Complete

- **PATCH /tasks/{id}/complete**
- **Description**: Marks a specific todo task as complete for the authenticated user.
- **Request**:
    - **Path Parameters**:
        - `user_id` (UUID/Integer): The ID of the authenticated user.
        - `id` (UUID/Integer): The ID of the task to mark as complete.
    - **Headers**:
        - `Authorization: Bearer <JWT>` (Required)
- **Response**:
    - `200 OK`:
        ```json
        {
            "id": "uuid-of-task",
            "title": "Task title",
            "description": "Task description",
            "completed": true,
            "owner_id": "uuid-of-user"
        }
        ```
    - `401 Unauthorized`: If no valid JWT is provided.
    - `403 Forbidden`: If the task belongs to another user.
    - `404 Not Found`: If the task ID does not exist for the authenticated user.
