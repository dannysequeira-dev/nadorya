# Spec 000 — Foundation

Status: Initial implementation; acceptance requires local/CI verification.

## Goal

Establish a reproducible repository structure, contributor policies, initial brand integration, four application entry points, contract fixture and quality gates. Prove that web, CLI, and MCP can consume the same API liveness boundary.

## In scope

- MIT license, README, contribution and conduct policies, security reporting and agent instructions.
- Cargo, pnpm, uv workspaces; explicit toolchain versions and committed lockfiles.
- Rust API `GET /health/live` and a language-neutral OpenAPI contract/fixture.
- Rust CLI `health`, minimal web BFF and health page, Python MCP stdio `health_check`.
- Canonical branding integration and Neshel-UI adoption boundary.
- Local-only PostgreSQL Compose service.
- Pull-request CI with least-privilege permissions and locked dependencies.

## Out of scope

Authentication and authorization, project/work item data, database schema/migration, workflow engine, GitHub integration, remote MCP, agent execution, full board/roadmap, deployment, production security and release distribution. No fake data or implied completed capabilities.

## Acceptance

- Archive overlays an existing repo without replacing branding or Git metadata.
- All three root lockfiles exist; clean frozen/locked installs succeed.
- API liveness matches the canonical fixture, returns 200 and unrelated routes return 404.
- CLI and MCP use typed HTTP clients, reject invalid payloads/origins as applicable, and expose no mutation tools.
- Web builds and can report API availability through the BFF with 503 on failure.
- Format/lint/type/test/build gates pass. GitHub-hosted CI and local Docker smoke tests are verified by the maintainer.
- No production credentials or real project data are committed.

## Future work

Spec 001 must define identity, sessions, OAuth provider account linking, agent credentials, RBAC, security boundaries and isolation before project data is exposed.
