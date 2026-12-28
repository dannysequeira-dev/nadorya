# Local development

The default API origin is http://127.0.0.1:8080. The web development server is http://localhost:3000. Set NADORYA_API_URL in the process environment to point the CLI, MCP or web BFF at another trusted origin. Set NADORYA_API_BIND before starting the API to change its socket. The API itself does not read .env files automatically. Never bind the unauthenticated foundation to a public interface.

Windows PowerShell example:

```powershell
$env:NADORYA_API_URL = "http://127.0.0.1:8080"
cargo run --locked -p nadorya-cli -- health
```

Docker Compose reads .env if you create one from .env.example. The database volume persists until explicitly removed. Do not run `docker compose down -v` unless you intend to delete local database data.

The API currently reports process liveness only. Do not interpret an HTTP 200 as database readiness. The web BFF does not expose the server-side API URL to the browser.

Foundation Rust and Python clients connect directly to the configured API origin; ambient proxy variables are not used by those clients. Corporate proxy support can be explicitly designed later.
