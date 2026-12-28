# Architecture overview

NADORYA is a polyglot monorepo. The Rust modular monolith will own domain rules, authorization and persistence. The web application can use Next.js route handlers as a BFF; it does not implement independent domain rules. CLI and MCP use scoped HTTP clients; they never query the database directly.

## Foundation boundaries

- API: loopback liveness only; no persistence or authorization yet.
- Web: one branded connectivity page, BFF health proxy, server-state and local-state providers.
- CLI and MCP: read-only liveness operations.
- Contracts: OpenAPI and shared synthetic fixture. Typed clients validate the response.
- PostgreSQL: optional local container only; not a readiness dependency.
- Branding: canonical assets are already in branding/, copied into ignored web output.

## Planned model

Independent workspaces/projects; project members and scoped roles; work item hierarchy and multi-assignment; configurable workflow statuses and transitions; dependency edges; planning/milestones; repository bindings; distinct agent identities and auditable evidence. Workflow status and deployment status should remain distinguishable. All rules require scoped authorization and safe concurrent writes.

Add domain crates with reviewed specs. Use transactions for durable invariants. Consider an outbox only when asynchronous effects are needed. REST and OpenAPI are the initial contracts. SSE can carry live changes later. Do not add a broker, cache, microservices, or event sourcing merely for architectural symmetry.

## Frontend

Neshel-UI is the preferred component system; activate it after confirming its package name/version. Use accessible product-specific compositions, TanStack Query for remote state, Jotai for UI state, and Valibot for validation at browser/transport boundaries. dnd-kit and form libraries will be added when a reviewed board/form spec needs them.
