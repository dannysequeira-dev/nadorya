# Foundation verification

The initial foundation was validated in a Linux development environment using Node 24.24.0, pnpm 11.25.0, Rust 1.101.0, Python 3.12.16 and uv 0.13.15.

| Check                                                                                                   | Outcome                                                                                           |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| pnpm install --frozen-lockfile                                                                          | Passed                                                                                            |
| pnpm check (structure, formatting, ESLint with zero warnings, typecheck, Vitest, Next production build) | Passed; 4 TypeScript tests                                                                        |
| cargo fmt --all -- --check                                                                              | Passed                                                                                            |
| cargo clippy --workspace --all-targets --locked -- -D warnings                                          | Passed                                                                                            |
| cargo test --workspace --locked                                                                         | Passed; 4 Rust tests                                                                              |
| cargo build --workspace --locked                                                                        | Passed                                                                                            |
| uv sync --locked --all-packages                                                                         | Passed                                                                                            |
| Ruff lint and format                                                                                    | Passed                                                                                            |
| Pyright                                                                                                 | Passed; 0 errors, warnings or information                                                         |
| Pytest                                                                                                  | Passed; 3 Python tests                                                                            |
| Cross-interface smoke (scripts/smoke.py)                                                                | Passed; API, CLI, MCP stdio discovery/call, web BFF, branding asset, and HTTP 503 after API stops |

## Remaining verification

The repository has not been pushed or run in GitHub Actions from this environment. Docker was not available to start PostgreSQL. Windows PowerShell execution and non-Linux runtime builds remain to be verified. The smoke script is intended to run on the maintainer's machine and in CI after builds.

Neshel-UI is intentionally deferred until package coordinates are confirmed. ESLint 9 is retained because the installed Next.js lint plugins do not yet declare ESLint 10 peer compatibility; track upgrading when supported. No formal security audit or production readiness claim is made.
