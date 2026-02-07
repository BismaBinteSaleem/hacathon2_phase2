---
id: 0001
title: Update project constitution with initial principles
stage: constitution
date: 2026-02-07
surface: agent
model: gemini-1.5-flash
feature: none
branch: main
user: unknown
command: /sp.constitution
labels: ["constitution", "project-setup"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
  - .gemini/commands/sp.constitution.toml
tests:
  - none
---

## Prompt

/sp.constitution Project: Phase II – Todo Full-Stack Web Application (AI-Agentic Development)

Objective:
Transform a console-based Todo application into a modern, secure, multi-user full-stack web application using an agentic, spec-driven workflow with no manual coding.

Core principles:
- Spec-first development (no implementation before specification approval)
- Agentic autonomy (all code generated via Claude Code)
- Security by design (authentication, authorization, and isolation enforced at every layer)
- Deterministic behavior (predictable API responses and state transitions)
- Maintainability (clear separation of concerns across frontend, backend, and auth)
- Reproducibility (entire system can be regenerated from specs and prompts)

Key standards:
- All features must map directly to explicit requirements in the specification
- Every API endpoint must enforce authenticated user identity
- Task ownership must be enforced at database, API, and business-logic levels
- JWT-based authentication must be verified server-side on every request
- RESTful conventions must be strictly followed
- Error handling must use appropriate HTTP status codes
- Environment variables must be used for secrets and configuration
- No hardcoded credentials or secrets

Technology constraints:
- Frontend: Next.js 16+ (App Router)
- Backend: Python FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth (JWT-based)
- Spec-driven tooling: Spec-Kit Plus + Claude Code
- No manual coding outside agent execution

Functional constraints:
- Implement all 5 Basic Level Todo features as a web application
- Support multiple users with strict data isolation
- Persistent storage required for all task data
- Responsive frontend UI required
- REST API must match the defined endpoint contract
- All API routes require valid JWT after authentication is enabled

Security constraints:
- JWT tokens must be verified using a shared secret across services
- Requests without valid JWT must return 401 Unauthorized
- Users must only access and mutate their own tasks
- Token expiry must be respected
- Backend must be stateless with respect to authentication

Process constraints:
- Workflow must follow: Write spec → Generate plan → Break into tasks → Implement
- Each phase must be reviewable independently
- Prompts, plans, and iterations are part of the deliverable
- No skipping or merging of spec, plan, and task phases

Success criteria:
- All specified API endpoints function correctly
- Authentication and authorization are enforced end-to-end
- Each user can only see and manage their own tasks
- Application runs successfully with the defined tech stack
- System can be regenerated from specs without manual intervention
- Passes functional, security, and isolation review
Project: Phase II – Todo Full-Stack Web Application (AI-Agentic Development)

Objective:
Transform a console-based Todo application into a modern, secure, multi-user full-stack web application using an agentic, spec-driven workflow with no manual coding.

Core principles:
- Spec-first development (no implementation before specification approval)
- Agentic autonomy (all code generated via Claude Code)
- Security by design (authentication, authorization, and isolation enforced at every layer)
- Deterministic behavior (predictable API responses and state transitions)
- Maintainability (clear separation of concerns across frontend, backend, and auth)
- Reproducibility (entire system can be regenerated from specs and prompts)

Key standards:
- All features must map directly to explicit requirements in the specification
- Every API endpoint must enforce authenticated user identity
- Task ownership must be enforced at database, API, and business-logic levels
- JWT-based authentication must be verified server-side on every request
- RESTful conventions must be strictly followed
- Error handling must use appropriate HTTP status codes
- Environment variables must be used for secrets and configuration
- No hardcoded credentials or secrets

Technology constraints:
- Frontend: Next.js 16+ (App Router)
- Backend: Python FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth (JWT-based)
- Spec-driven tooling: Spec-Kit Plus + Claude Code
- No manual coding outside agent execution

Functional constraints:
- Implement all 5 Basic Level Todo features as a web application
- Support multiple users with strict data isolation
- Persistent storage required for all task data.
- Responsive frontend UI required
- REST API must match the defined endpoint contract
- All API routes require valid JWT after authentication is enabled

Security constraints:
- JWT tokens must be verified using a shared secret across services
- Requests without valid JWT must return 401 Unauthorized
- Users must only access and mutate their own tasks
- Token expiry must be respected
- Backend must be stateless with respect to authentication

Process constraints:
- Workflow must follow: Write spec → Generate plan → Break into tasks → Implement
- Each phase must be reviewable independently
- Prompts, plans, and iterations are part of the deliverable
- No skipping or merging of spec, plan, and task phases

Success criteria:
- All specified API endpoints function correctly
- Authentication and authorization are enforced end-to-end
- Each user can only see and manage their own tasks
- Application runs successfully with the defined tech stack
- System can be regenerated from specs without manual intervention
- Passes functional, security, and isolation review

## Response snapshot

Updated the project constitution file (.specify/memory/constitution.md) with initial core principles, standards, constraints, and governance rules based on the user's input. Reviewed dependent templates and updated sp.constitution.toml to generalize agent-specific naming.

## Outcome

- ✅ Impact: The project constitution was successfully created/updated, establishing foundational principles and guidelines for future development.
- 🧪 Tests: none
- 📁 Files: Updated .specify/memory/constitution.md and .gemini/commands/sp.constitution.toml
- 🔁 Next prompts: Review the updated constitution and proceed with /sp.specify to begin feature definition.
- 🧠 Reflection: Ensure all dependent templates are actively reviewed and updated where necessary in future runs.

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): null
