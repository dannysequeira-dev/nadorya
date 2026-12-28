from typing import Literal

import httpx
from pydantic import BaseModel

DEFAULT_API_URL = "http://127.0.0.1:8080"


class HealthResponse(BaseModel):
    service: Literal["nadorya-api"]
    status: Literal["ok"]


class ApiClient:
    """Typed HTTP adapter; never owns domain logic."""

    def __init__(self, client: httpx.AsyncClient, base_url: str = DEFAULT_API_URL):
        origin = httpx.URL(base_url)
        if (
            origin.scheme not in ("http", "https")
            or not origin.host
            or origin.userinfo
            or origin.query
            or origin.fragment
            or origin.path != "/"
        ):
            raise ValueError("API base URL must be an HTTP(S) origin without credentials")
        self._client = client
        self._origin = origin

    async def health(self) -> HealthResponse:
        response = await self._client.get(
            self._origin.join("/health/live"),
            timeout=5.0,
            follow_redirects=False,
        )
        response.raise_for_status()
        return HealthResponse.model_validate(response.json())
