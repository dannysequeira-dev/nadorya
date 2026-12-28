# ADR 0001 — Polyglot monorepo and modular monolith

Status: Accepted as initial foundation direction.

## Context

The same project-management capabilities need web, CLI and MCP entry points. The project starts as a self-hosted open source system, without mature domain requirements or a need for distributed services.

## Decision

Use Rust/Axum API and Rust CLI, Next.js/TypeScript web, and Python MCP SDK. Organize apps, domain crates (when introduced), shared packages and language-neutral contracts in one repository. Use Cargo, pnpm, uv and Turborepo for JavaScript tasks. Use PostgreSQL for future persistence. Keep one domain implementation and expose it via REST/OpenAPI.

## Consequences

Three toolchains and lockfiles must be synchronized and validated. The CLI can share typed Rust transport components; TypeScript and Python use contract-aligned clients. Rust can slow early implementation compared with familiar Java. The modular monolith avoids distributed failure modes at this stage. Decisions may evolve through new ADRs rather than implicit rewrites.
