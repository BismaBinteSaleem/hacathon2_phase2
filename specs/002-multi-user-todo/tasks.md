---

description: "Task list for Multi-User Todo Web Application with JWT Authentication implementation"
---

# Tasks: Multi-User Todo Web Application with JWT Authentication

**Input**: Design documents from `/specs/002-multi-user-todo/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Test tasks are not explicitly requested in the feature specification, so they are not included in the individual phases. Verification will be handled in the final phase.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `backend/src/`, `frontend/src/`
- Paths below assume this web app structure.

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Establish the basic project structure and initialize core environments.

- [x] T001 Create `backend/` directory for FastAPI application.
- [x] T002 Create `frontend/` directory for Next.js application.
- [x] T003 Initialize Python virtual environment in `backend/`.
- [x] T004 Create `requirements.txt` in `backend/` with initial dependencies (FastAPI, SQLModel, Pydantic, Uvicorn, python-multipart, passlib, python-jose, psycopg2-binary, `better_auth_sdk` - if available or mock).
- [x] T005 Initialize Next.js project in `frontend/` (using App Router).
- [x] T006 Create `package.json` with initial dependencies in `frontend/` (Next.js, React, React DOM, pnpm).
- [x] T007 Create `.env.example` in `backend/` for `DATABASE_URL` and `JWT_SECRET_KEY`.
- [x] T008 Create `.env.local.example` in `frontend/` for `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_JWT_SECRET_KEY`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Implement common infrastructure and core authentication setup that must be complete before any user story work begins.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T009 Define database connection configuration in `backend/src/database.py`.
- [x] T010 Create base SQLModel `User` and `Task` in `backend/src/models/models.py` from `data-model.md`.
- [x] T011 Implement initial FastAPI application instance in `backend/src/main.py`.
- [x] T012 Integrate Better Auth configuration for JWT into `backend/src/auth/auth.py` (or a dedicated auth module).
- [x] T013 Implement JWT verification middleware in `backend/src/auth/dependencies.py` to extract authenticated user.

---

## Phase 3: User Story 1 - User Authentication (Priority: P1) 🎯 MVP

**Goal**: Enable users to securely sign up, log in, and ensure API requests are authenticated.

**Independent Test**: Can be fully tested by creating a new account, logging in, and then logging out.

### Implementation for User Story 1

- [x] T014 [US1] Implement user registration endpoint (`POST /auth/register`) in `backend/src/api/auth.py`.
- [x] T015 [US1] Implement user login endpoint (`POST /auth/login`) to issue JWT in `backend/src/api/auth.py`.
- [x] T016 [P] [US1] Implement User service functions (e.g., `create_user`, `get_user_by_username`, `verify_password`) in `backend/src/services/user_service.py`.
- [x] T017 [P] [US1] Create basic user sign-up page (including form) in `frontend/src/app/signup/page.tsx`.
- [x] T018 [P] [US1] Create basic user sign-in page (including form) in `frontend/src/app/login/page.tsx`.
- [x] T019 [US1] Implement frontend API client for authentication (register, login) in `frontend/src/lib/auth.ts`.
- [x] T020 [US1] Implement basic frontend session handling for JWT tokens in `frontend/src/lib/session.ts` (e.g., storing in HTTP-only cookies or local storage securely).
- [x] T021 [US1] Implement auth-aware routes and redirects (e.g., to `/dashboard` if authenticated, to `/login` if not) in `frontend/src/middleware.ts` and `frontend/src/app/layout.tsx`.

**Checkpoint**: User Authentication should be fully functional and testable independently.

---

## Phase 4: User Story 2 - Task Management (Priority: P1)

**Goal**: Allow authenticated users to perform all CRUD operations on their own todo tasks.

**Independent Test**: Can be fully tested by a logged-in user performing all CRUD operations on their own tasks.

### Implementation for User Story 2

- [x] T022 [US2] Implement `POST /api/{user_id}/tasks` endpoint in `backend/src/api/tasks.py`.
- [x] T023 [US2] Implement `GET /api/{user_id}/tasks` endpoint in `backend/src/api/tasks.py`.
- [x] T024 [US2] Implement `GET /api/{user_id}/tasks/{id}` endpoint in `backend/src/api/tasks.py`.
- [x] T025 [US2] Implement `PUT /api/{user_id}/tasks/{id}` endpoint in `backend/src/api/tasks.py`.
- [x] T026 [US2] Implement `DELETE /api/{user_id}/tasks/{id}` endpoint in `backend/src/api/tasks.py`.
- [x] T027 [US2] Implement `PATCH /api/{user_id}/tasks/{id}/complete` endpoint in `backend/src/api/tasks.py`.
- [x] T028 [P] [US2] Implement task service functions (CRUD, ownership enforcement, validation) in `backend/src/services/task_service.py`.
- [x] T029 [P] [US2] Create task listing UI component in `frontend/src/components/TaskList.tsx`.
- [x] T030 [P] [US2] Create task creation UI component in `frontend/src/components/TaskForm.tsx`.
- [x] T031 [P] [US2] Create task detail/edit UI component in `frontend/src/components/TaskDetail.tsx`.
- [x] T032 [US2] Implement frontend API client for task management in `frontend/src/lib/tasks.ts`.
- [x] T033 [US2] Integrate task components into `frontend/src/app/dashboard/page.tsx` (or similar) with authentication checks.

**Checkpoint**: Task Management should be fully functional and testable independently.

---

## Final Phase: Polish & Cross-Cutting Concerns

**Purpose**: General improvements and final verification across all implemented features.

- [x] T034 Implement global exception handling for FastAPI backend in `backend/src/main.py`.
- [x] T035 Implement responsive design considerations for all key frontend components and pages.
- [x] T036 Verify end-to-end authentication flow and user isolation for tasks.
- [x] T037 Confirm persistence of data in Neon Serverless PostgreSQL.
- [x] T038 Ensure all functional and security success criteria from `spec.md` are met.
- [x] T039 Update `quickstart.md` with final installation/run instructions and any changes discovered during implementation.
- [x] T040 Create `README.md` for both `backend/` and `frontend/` directories with setup and usage instructions.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories.
- **User Stories (Phase 3+)**: All depend on Foundational phase completion.
  - User stories can then proceed in priority order (US1 → US2).
- **Polish (Final Phase)**: Depends on all desired user stories being complete.

### User Story Dependencies

- **User Story 1 (User Authentication)**: Can start after Foundational (Phase 2).
- **User Story 2 (Task Management)**: Depends on User Story 1 (User Authentication) for user context.

### Within Each User Story

- Models before services.
- Services before endpoints (backend).
- Core UI components before integration into pages (frontend).
- Story complete before moving to next priority.

### Parallel Opportunities

- **Phase 1 (Setup)**: Tasks T001 and T002 (creating `backend/` and `frontend/` directories) can be done in parallel. Tasks T003-T008, while listed sequentially for clarity, primarily involve setting up independent parts of the backend and frontend environments, and some could conceptually be initiated concurrently by different sub-agents if working on distinct codebases.
- **Phase 3 (US1 - User Authentication)**: Backend service functions (T016) can be implemented in parallel with frontend UI components (T017, T018).
- **Phase 4 (US2 - Task Management)**: Backend service functions (T028) can be implemented in parallel with frontend UI components (T029, T030, T031).

---

## Parallel Example: User Story 1

```bash
# Launch backend service functions for User Story 1:
- [ ] T016 [P] [US1] Implement User service functions (e.g., `create_user`, `get_user_by_username`, `verify_password`) in `backend/src/services/user_service.py`

# Launch frontend UI components for User Story 1:
- [ ] T017 [P] [US1] Create basic user sign-up page (including form) in `frontend/src/app/signup/page.tsx`
- [ ] T018 [P] [US1] Create basic user sign-in page (including form) in `frontend/src/app/login/page.tsx`
```

---

## Parallel Example: User Story 2

```bash
# Launch backend service functions for User Story 2:
- [ ] T028 [P] [US2] Implement task service functions (CRUD, ownership enforcement, validation) in `backend/src/services/task_service.py`

# Launch frontend UI components for User Story 2:
- [ ] T029 [P] [US2] Create task listing UI component in `frontend/src/components/TaskList.tsx`
- [ ] T030 [P] [US2] Create task creation UI component in `frontend/src/components/TaskForm.tsx`
- [ ] T031 [P] [US2] Create task detail/edit UI component in `frontend/src/components/TaskDetail.tsx`
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1.  Complete Phase 1: Setup.
2.  Complete Phase 2: Foundational (CRITICAL - blocks all stories).
3.  Complete Phase 3: User Story 1.
4.  **STOP and VALIDATE**: Test User Story 1 independently.
5.  Deploy/demo if ready.

### Incremental Delivery

1.  Complete Setup + Foundational → Foundation ready.
2.  Add User Story 1 → Test independently → Deploy/Demo (MVP!).
3.  Add User Story 2 → Test independently → Deploy/Demo.
4.  Each story adds value without breaking previous stories.

### Parallel Team Strategy

With multiple developers/sub-agents:

1.  Team completes Setup + Foundational together.
2.  Once Foundational is done:
    -   Sub-agent A: User Story 1 tasks.
    -   Sub-agent B: User Story 2 tasks.
3.  Stories complete and integrate independently.

---

## Notes

-   [P] tasks = different files, no dependencies.
-   [Story] label maps task to specific user story for traceability.
-   Each user story should be independently completable and testable.
-   Commit after each task or logical group.
-   Stop at any checkpoint to validate story independently.
-   Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence.
