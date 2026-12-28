import os

import httpx
from mcp.server.mcpserver import MCPServer
from nadorya_http_client import DEFAULT_API_URL, ApiClient

server = MCPServer("NADORYA")


@server.tool()
async def health_check() -> dict[str, str]:
    """Check the NADORYA API process liveness; no project data or mutations."""
    async with httpx.AsyncClient(trust_env=False) as client:
        result = await ApiClient(client, os.getenv("NADORYA_API_URL", DEFAULT_API_URL)).health()
        return {"service": result.service, "status": result.status}


def main() -> None:
    server.run(transport="stdio")


if __name__ == "__main__":
    main()
