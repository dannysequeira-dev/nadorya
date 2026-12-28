# HTTP contracts

OpenAPI is the language-neutral boundary. The Rust, TypeScript and Python DTOs currently mirror the single liveness schema manually. Consumers test against the same fixture. Introduce generated clients when the contract expands; do not claim current clients are generated.

Business-domain types belong in domain crates, not in transport contracts.
