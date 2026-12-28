<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="branding/assets/logos/nadorya-logo-dark.svg">
    <img alt="NADORYA" src="branding/assets/logos/nadorya-logo-light.svg" width="430">
  </picture>

### Every vision needs direction.

AI-native engineering project management for humans and intelligent agents.

**Open source · Self-hosted by design · MIT licensed**
</div>

## What is NADORYA?

NADORYA is an engineering operations platform intended to help teams organize projects, plan work, track delivery, and collaborate with AI agents through a shared source of truth. The web workspace, command-line client, and Model Context Protocol (MCP) server will consume the same Rust API.

> **Development status:** Foundation / pre-alpha (Spec 000). The repository currently establishes the toolchain, application shells, API liveness contract, and quality gates. Project management, authentication, persistence, and GitHub integration are not implemented yet. Do not expose this development stack to the public internet.

## Product direction

- Independent workspaces and projects, configurable workflows and permissions.
- Epics, features, stories, tasks, bugs, dependencies, assignees and QA ownership.
- Project overview, backlog, board, roadmap, milestones and activity.
- Google and GitHub sign-in; personal and agent identities with scoped permissions.
- Repository and pull-request integration; CI evidence and release tracking.
- CLI and MCP as first-class interfaces, not separate implementations of business rules.
- Auditability, self-hosting, exportability and accessible light/dark interfaces.

## Architecture

```mermaid
flowchart LR
    Web["Next.js web / BFF"] --> API["Rust API · Axum"]
    CLI["Rust CLI"] --> API
    MCP["Python MCP"] --> API
    API --> Domains["Domain modules (planned)"]
    Domains -.-> DB["PostgreSQL (planned persistence)"]
    API -.-> GitHub["GitHub integration (planned)"]
```

NADORYA starts as a modular monolith, using explicit domain boundaries and a versioned HTTP contract. One business-rule implementation will serve all entry points. No microservices, message broker, or event sourcing are required at the foundation stage.

| Layer       | Stack                                                          |
| ----------- | -------------------------------------------------------------- |
| Web         | Next.js App Router, TypeScript, TanStack Query, Jotai, Valibot |
| Design      | NADORYA tokens; Neshel-UI first once its package is configured |
| API         | Rust, Axum, Tokio, Serde, Tracing                              |
| CLI         | Rust, Clap, typed HTTP client                                  |
| MCP         | Python, MCP SDK 2.x, HTTPX, Pydantic                           |
| Persistence | PostgreSQL (local container; application persistence planned)  |
| Workspaces  | Cargo, pnpm, uv, Turborepo                                     |
| CI          | GitHub Actions, standard hosted runners                        |

## Repository layout

```text
NADORYA/
├── apps/
│   ├── api/                    # Rust HTTP entry point
│   ├── web/                    # Next.js web + BFF
│   ├── cli/                    # Rust command-line application
│   └── mcp/                    # Python MCP stdio server
├── domains/                    # Future Rust domain modules
├── packages/
│   ├── contracts/              # Language-neutral OpenAPI + fixture
│   ├── core/                   # Shared TypeScript technical primitives
│   ├── ui/                     # Product-specific UI compositions
│   ├── http-client/            # TypeScript fetcher and client
│   ├── rust-contracts/         # Rust HTTP DTOs
│   ├── rust-http-client/       # Rust HTTP client
│   ├── python-http-client/     # Python HTTP client
│   └── typescript-config/
├── branding/                   # Existing canonical brand assets
├── docs/                       # Architecture, ADRs, specs, runbooks
├── infrastructure/             # Infrastructure notes
├── scripts/                    # Cross-platform bootstrap and checks
├── .github/                    # CI, templates, dependency updates
├── Cargo.toml
├── package.json
├── pyproject.toml
└── compose.yaml
```

## Getting started

Install the following tools (versions pinned in repository configuration):

| Tool                | Baseline                               |
| ------------------- | -------------------------------------- |
| Git                 | Recent stable                          |
| Node.js             | 26 LTS (26.15.1 in CI)                 |
| pnpm                | 11.25.0                                |
| Rust                | 1.101.0 via rustup; rustfmt and Clippy |
| Python              | 3.12                                   |
| uv                  | 0.13.15                                |
| Docker + Compose v2 | Optional until database integration    |

The setup assumes the existing NADORYA brand kit is under `branding/`.

### 1. Bootstrap

Windows (PowerShell):

```powershell
npm install --global pnpm@11.25.0
uv python install 3.12
rustup show
pwsh -NoProfile -File ./scripts/bootstrap.ps1
```

If PowerShell 7 is unavailable, run `powershell -ExecutionPolicy Bypass -File .\scriptsootstrap.ps1` (process-scoped policy only). macOS/Linux:

```bash
npm install --global pnpm@11.25.0
uv python install 3.12
rustup show
bash scripts/bootstrap.sh
```

Bootstrap uses the committed lockfiles, syncs brand assets into the web app, and prepares local dependencies. It never changes your canonical branding, creates production credentials, or deploys anything.

### 2. Run the API

```shell
cargo run --locked -p nadorya-api
```

Expected endpoint: `http://127.0.0.1:8080/health/live`.

### 3. Run the web

In a second terminal:

```shell
pnpm dev
```

Open http://localhost:3000. The branded foundation page displays API liveness through its server-side BFF. It is not yet the project workspace.

### 4. Run the CLI and MCP

```shell
cargo run --locked -p nadorya-cli -- health
uv run --locked --package nadorya-mcp nadorya-mcp
```

The MCP process uses stdio and waits for an MCP client, so it is not an interactive terminal program. See [MCP setup](docs/development/mcp.md) for configuration and its read-only health tool.

Optional local PostgreSQL:

```shell
docker compose up -d postgres
docker compose ps
docker compose down
```

The foundation API does not use PostgreSQL yet. Do not use the supplied local-only database credentials outside development. See [local development](docs/development/local-development.md).

## Quality gates

```shell
pnpm check
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --workspace --locked
uv sync --locked --all-packages
uv run --locked --all-packages ruff check .
uv run --locked --all-packages ruff format --check .
uv run --locked --all-packages pyright
uv run --locked --all-packages pytest
```

Run all four entry points together after compiling:

```shell
cargo build --workspace --locked
pnpm build
uv run --locked --all-packages python scripts/smoke.py
```

GitHub Actions runs the checks on pull requests, including cross-interface connectivity. Review the [initial verification report](docs/development/foundation-verification.md) for actual local results and remaining checks. See [GitHub repository setup](docs/development/github-setup.md) and configure the `Foundation / all gates` check as required after the first successful run.

## Roadmap

| Spec | Focus                                                         |
| ---- | ------------------------------------------------------------- |
| 000  | Foundation, contracts, quality gates                          |
| 001  | Identity, authentication, authorization                       |
| 002  | Workspaces, projects, memberships                             |
| 003  | Work items, custom workflow, transitions                      |
| 004  | CLI/MCP work context, agent identity and claims               |
| 005  | Web workspace, backlog, board                                 |
| 006  | Planning, roadmap, dependencies and progress                  |
| 007  | GitHub repositories, PRs, CI, release tracking                |
| 008  | Automation, evidence, documentation and operational knowledge |

The roadmap is indicative; increments and scope are governed by reviewed specs.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), [SECURITY.md](SECURITY.md) and [AGENTS.md](AGENTS.md). Start with [Spec 000](docs/specs/000-foundation.md) and the [architecture overview](docs/architecture/overview.md).

## License

The software is licensed under the [MIT License](LICENSE). Third-party dependencies and fonts retain their own licenses. Brand assets identify the project; the MIT software license is not a grant of trademark rights.
