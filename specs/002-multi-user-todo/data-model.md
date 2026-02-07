# Data Model for Multi-User Todo Web Application

**Feature**: 002-multi-user-todo
**Date**: 2026-02-07
**Source**: `specs/002-multi-user-todo/spec.md`

## Entities

### User

- **Description**: Represents an individual user of the Todo application.
- **Attributes**:
    - `user_id` (UUID/Integer): Unique identifier for the user. Primary Key.
    - `username` (String): Unique username for authentication.
    - `hashed_password` (String): Hashed password for security.
    - `email` (String, Optional): User's email address.
- **Relationships**:
    - One-to-Many with `Task` (a User can have multiple Tasks).

### Task

- **Description**: Represents a single todo item belonging to a user.
- **Attributes**:
    - `id` (UUID/Integer): Unique identifier for the task. Primary Key.
    - `title` (String): The title or description of the task.
    - `description` (String, Optional): A more detailed description of the task.
    - `completed` (Boolean): Status indicating if the task is completed (default: `False`).
    - `owner_id` (UUID/Integer): Foreign Key referencing `User.user_id`, indicating the user who owns this task.
- **Relationships**:
    - Many-to-One with `User` (many Tasks can belong to one User).

## Validation Rules

### User

- `username`: Must be unique, minimum length, maximum length.
- `hashed_password`: Must be present, result of a strong hashing algorithm.
- `email`: If present, must be a valid email format.

### Task

- `title`: Must be present, minimum length, maximum length.
- `completed`: Must be a boolean value.
- `owner_id`: Must reference an existing `User.user_id`.

## State Transitions

### Task

- `completed`: Can transition from `False` to `True`. Cannot transition from `True` to `False` (for simplicity, or require explicit un-completion).
