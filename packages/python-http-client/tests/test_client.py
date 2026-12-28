import asyncio
import json
from pathlib import Path

import httpx
import pytest
from nadorya_http_client import ApiClient
from pydantic import ValidationError


def test_canonical_fixture():
    fixture = json.loads(
        (Path(__file__).resolve().parents[2] / "contracts/fixtures/health-live.json").read_text()
    )

    async def run():
        def handler(request: httpx.Request) -> httpx.Response:
            assert str(request.url) == "http://127.0.0.1:8080/health/live"
            return httpx.Response(200, json=fixture)

        async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as client:
            assert (await ApiClient(client).health()).model_dump() == fixture

    asyncio.run(run())


def test_invalid_payload():
    async def run():
        transport = httpx.MockTransport(lambda _: httpx.Response(200, json={"status": "wrong"}))
        async with httpx.AsyncClient(transport=transport) as client:
            with pytest.raises(ValidationError):
                await ApiClient(client).health()

    asyncio.run(run())
