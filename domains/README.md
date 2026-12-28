# Domains

Planned bounded contexts: identity, access-control, workspaces, projects, work-items, workflows, planning, integrations, agents, notifications and audit. Create a crate only when a reviewed spec introduces behavior or data ownership. Do not create empty domain crates or premature inter-service communication. A typical crate will expose domain entities/value objects, application use cases and ports, and infrastructure adapters as needed.
