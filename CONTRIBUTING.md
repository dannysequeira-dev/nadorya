# Contributing to NADORYA

Thank you for helping us build NADORYA.

## Before changing code

1. Read the README, architecture overview, relevant ADRs and active spec.
2. Discuss significant behavior or architecture changes in an issue or pull request before implementing them.
3. Prefer a small, coherent scope and create a branch from current main.
4. Keep project data, credentials, personal information and production logs out of this public repository.

## Development

Follow the README setup instructions. Use the pinned toolchains and root lockfiles; commit lockfile changes together with intentional dependency changes. Avoid generated build output, vendored modules, and unrelated formatting changes.

## Commit and pull request conventions

Use Conventional Commits, for example:

- `feat(work-items): add validated transitions`
- `fix(api): reject duplicate claims`
- `docs(architecture): record workflow decision`
- `chore(ci): update quality gate`

Include a concise description, motivation, linked issue/spec, test evidence, and security or migration considerations. For a bug, add a regression test where practical.

Run relevant quality gates, including the full suite for cross-cutting changes. Do not report tests as passing unless executed successfully. Generated branding files should remain derived from the canonical assets.

## Review and acceptance

Maintainers may request changes to scope, architecture, naming, tests, or documentation. A green pipeline does not replace human review. Changes that affect authentication, permissions, data isolation, contracts, or irreversible operations require particular care.

## Security and conduct

Follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report security vulnerabilities privately as described in [SECURITY.md](SECURITY.md), not in public issues.
