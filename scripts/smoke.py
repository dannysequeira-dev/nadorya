"""Cross-platform smoke of built API, CLI, MCP stdio, and Next.js BFF."""

import asyncio
import json
import os
import socket
import subprocess
import sys
import time
from contextlib import contextmanager
from pathlib import Path

import httpx
from mcp import ClientSession, StdioServerParameters, stdio_client

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "apps/web"
SUFFIX = ".exe" if os.name == "nt" else ""
API = ROOT / f"target/debug/nadorya-api{SUFFIX}"
CLI = ROOT / f"target/debug/nadorya{SUFFIX}"
FIXTURE = json.loads((ROOT / "packages/contracts/fixtures/health-live.json").read_text())


def free_port():
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        return sock.getsockname()[1]


def stop(process):
    if process.poll() is None:
        process.terminate()
        try:
            process.wait(timeout=5)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait(timeout=5)


@contextmanager
def start(command, *, cwd=ROOT, env=None):
    process = subprocess.Popen(command, cwd=cwd, env=env)
    try:
        yield process
    finally:
        stop(process)


def wait_for(client, url, process, status=200):
    deadline = time.monotonic() + 25
    while time.monotonic() < deadline:
        if process.poll() is not None:
            raise RuntimeError(f"Service exited early: {process.returncode}")
        try:
            response = client.get(url)
            if response.status_code == status:
                return response
        except httpx.RequestError:
            pass
        time.sleep(0.2)
    raise RuntimeError(f"Timed out waiting for {url} to return {status}")


async def mcp_smoke(api_url):
    # The legacy handshake also verifies interoperability with earlier MCP clients.
    params = StdioServerParameters(
        command=sys.executable,
        args=["-m", "nadorya_mcp.server"],
        env={"NADORYA_API_URL": api_url},
        cwd=str(ROOT),
    )
    async with stdio_client(params) as (reader, writer):
        async with ClientSession(reader, writer) as session:
            result = await session.initialize()
            assert result.server_info.name == "NADORYA"
            tools = await session.list_tools()
            assert [tool.name for tool in tools.tools] == ["health_check"]
            health = await session.call_tool("health_check", {})
            assert not health.is_error, health
            assert health.structured_content == FIXTURE, health


def main():
    for required in (API, CLI, WEB / ".next/BUILD_ID"):
        if not required.is_file():
            raise SystemExit(
                f"Missing build output {required}; run cargo build and pnpm build first."
            )
    api_port, web_port = free_port(), free_port()
    while web_port == api_port:
        web_port = free_port()
    api_url = f"http://127.0.0.1:{api_port}"
    web_url = f"http://127.0.0.1:{web_port}"
    env = {**os.environ, "NADORYA_API_URL": api_url, "NEXT_TELEMETRY_DISABLED": "1"}
    next_bin = WEB / "node_modules/next/dist/bin/next"
    with (
        httpx.Client(trust_env=False, timeout=2) as client,
        start([str(API)], env={**env, "NADORYA_API_BIND": f"127.0.0.1:{api_port}"}) as api,
    ):
        assert wait_for(client, api_url + "/health/live", api).json() == FIXTURE
        assert client.get(api_url + "/api/v1/projects").status_code == 404
        cli = subprocess.run(
            [str(CLI), "health"], env=env, check=True, capture_output=True, text=True, timeout=10
        )
        assert cli.stdout.strip() == "nadorya-api: ok", cli
        asyncio.run(asyncio.wait_for(mcp_smoke(api_url), timeout=20))
        print("API contract, Rust CLI and MCP stdio: PASS", flush=True)
        with start(
            ["node", str(next_bin), "start", "--hostname", "127.0.0.1", "--port", str(web_port)],
            cwd=WEB,
            env=env,
        ) as web:
            assert wait_for(client, web_url + "/api/health", web).json() == FIXTURE
            assert "Every vision needs direction" in client.get(web_url).text
            assert client.get(web_url + "/brand/nadorya-logo-light.svg").status_code == 200
            stop(api)
            assert wait_for(client, web_url + "/api/health", web, 503).json() == {
                "status": "unavailable"
            }
            print("Next.js BFF, branding and unavailable response: PASS", flush=True)


if __name__ == "__main__":
    main()
