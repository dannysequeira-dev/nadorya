import asyncio

import httpx
from nadorya_mcp import server as module


def test_health_tool(monkeypatch):
    transport = httpx.MockTransport(
        lambda _: httpx.Response(200, json={"service": "nadorya-api", "status": "ok"})
    )
    original = httpx.AsyncClient
    monkeypatch.setattr(
        module.httpx, "AsyncClient", lambda **kwargs: original(transport=transport, **kwargs)
    )
    assert asyncio.run(module.health_check()) == {"service": "nadorya-api", "status": "ok"}
