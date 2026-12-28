import { describe, expect, it, vi } from "vitest";
import { ApiClient, Fetcher, HttpError } from "../src/index";
import fixture from "../../contracts/fixtures/health-live.json";

describe("API client", () => {
  it("validates the canonical liveness fixture", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(Response.json(fixture));
    const api = new ApiClient(new Fetcher("http://localhost:8080", fetchMock));
    await expect(api.health()).resolves.toEqual(fixture);
    expect(fetchMock.mock.calls[0]?.[0].toString()).toBe("http://localhost:8080/health/live");
  });
  it("rejects invalid payloads", async () => {
    const mock = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ status: "unknown" }));
    await expect(new ApiClient(new Fetcher(undefined, mock)).health()).rejects.toThrow();
  });
  it("normalizes HTTP errors", async () => {
    const mock = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 503 }));
    await expect(new ApiClient(new Fetcher(undefined, mock)).health()).rejects.toBeInstanceOf(
      HttpError,
    );
  });
  it("rejects a different origin", async () => {
    const mock = vi.fn<typeof fetch>();
    await expect(
      new Fetcher(undefined, mock).getJson("https://example.org/health"),
    ).rejects.toThrow("Cross-origin");
    expect(mock).not.toHaveBeenCalled();
  });
});
