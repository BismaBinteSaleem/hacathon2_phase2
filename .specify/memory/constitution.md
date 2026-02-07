<!-- Sync Impact Report:
Version change: None (initial creation) → 1.0.0
Modified principles: All (initial creation)
Added sections: Standards & Constraints, Development Process & Success Criteria
Removed sections: None
Templates requiring updates:
- .specify/templates/plan-template.md: ⚠ pending
- .specify/templates/spec-template.md: ⚠ pending
- .specify/templates/tasks-template.md: ⚠ pending
- .specify/commands/sp.adr.toml: ✅ updated
- .specify/commands/sp.analyze.toml: ✅ updated
- .specify/commands/sp.checklist.toml: ✅ updated
- .specify/commands/sp.clarify.toml: ✅ updated
- .specify/commands/sp.constitution.toml: ✅ updated
- .specify/commands/sp.git.commit_pr.toml: ✅ updated
- .specify/commands/sp.implement.toml: ✅ updated
- .specify/commands/sp.phr.toml: ✅ updated
- .specify/commands/sp.plan.toml: ✅ updated
- .specify/commands/sp.reverse-engineer.toml: ✅ updated
- .specify/commands/sp.specify.toml: ✅ updated
- .specify/commands/sp.tasks.toml: ✅ updated
- .specify/commands/sp.taskstoissues.toml: ✅ updated
Follow-up TODOs: None
-->
# Phase II – Todo Full-Stack Web Application (AI-Agentic Development) Constitution

## Core Principles

### Spec-first development
No implementation before specification approval.

### Agentic autonomy
All code generated via Claude Code, with no manual coding outside agent execution.

### Security by design
Authentication, authorization, and isolation enforced at every layer.

### Deterministic behavior
Predictable API responses and state transitions.

### Maintainability
Clear separation of concerns across frontend, backend, and auth.

### Reproducibility
Entire system can be regenerated from specs and prompts.

## Standards & Constraints

### Key standards
* All features must map directly to explicit requirements in the specification.
* Every API endpoint must enforce authenticated user identity.
* Task ownership must be enforced at database, API, and business-logic levels.
* JWT-based authentication must be verified server-side on every request.
* RESTful conventions must be strictly followed.
* Error handling must use appropriate HTTP status codes.
* Environment variables must be used for secrets and configuration.
* No hardcoded credentials or secrets.

### Technology constraints
* Frontend: Next.js 16+ (App Router).
* Backend: Python FastAPI.
* ORM: SQLModel.
* Database: Neon Serverless PostgreSQL.
* Authentication: Better Auth (JWT-based).
* Spec-driven tooling: Spec-Kit Plus + Claude Code.
* No manual coding outside agent execution.

### Functional constraints
* Implement all 5 Basic Level Todo features as a web application.
* Support multiple users with strict data isolation.
* Persistent storage required for all task data.
* Responsive frontend UI required.
* REST API must match the defined endpoint contract.
* All API routes require valid JWT after authentication is enabled.

### Security constraints
* JWT tokens must be verified using a shared secret across services.
* Requests without valid JWT must return 401 Unauthorized.
* Users must only access and mutate their own tasks.
* Token expiry must be respected.
* Backend must be stateless with respect to authentication.

## Development Process & Success Criteria

### Process constraints
* Workflow must follow: Write spec → Generate plan → Break into tasks → Implement.
* Each phase must be reviewable independently.
* Prompts, plans, and iterations are part of the deliverable.
* No skipping or merging of spec, plan, and task phases.

### Success criteria
* All specified API endpoints function correctly.
* Authentication and authorization are enforced end-to-end.
* Each user can only see and manage their own tasks.
* Application runs successfully with the defined tech stack.
* System can be regenerated from specs without manual intervention.
* Passes functional, security, and isolation review.

## Governance
Constitution supersedes all other practices.
Amendments require documented rationale, explicit approval, and a clear migration plan for any affected systems.
All pull requests and code reviews must verify compliance with established constitutional principles.
Complexity must always be justified and aligned with project objectives.
Runtime development guidance and best practices are maintained in supplementary documentation (e.g., `README.md`, `docs/`).

**Version**: 1.0.0 | **Ratified**: 2026-02-07 | **Last Amended**: 2026-02-07