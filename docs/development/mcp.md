# MCP development

Start the Rust API first. The Python MCP adapter uses the official SDK 2.x and stdio; it provides the read-only `health_check` tool. It does not execute models or access repositories.

Example local MCP client configuration (adapt the absolute path and use the client's documented configuration mechanism):

```json
{
  "mcpServers": {
    "nadorya": {
      "command": "uv",
      "args": [
        "--directory",
        "C:/Users/you/projects/NADORYA",
        "run",
        "--locked",
        "--package",
        "nadorya-mcp",
        "nadorya-mcp"
      ],
      "env": { "NADORYA_API_URL": "http://127.0.0.1:8080" }
    }
  }
}
```

Keep stdout reserved for MCP protocol messages. Do not place credentials in committed MCP configuration. Remote transports and agent authorization are intentionally deferred until identity and access control are defined.
