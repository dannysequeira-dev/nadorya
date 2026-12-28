import { API_LIVENESS_PATH, DEFAULT_API_URL } from "@nadorya/core";
import * as v from "valibot";

export const HealthSchema = v.object({
  service: v.literal("nadorya-api"),
  status: v.literal("ok"),
});
export type HealthResponse = v.InferOutput<typeof HealthSchema>;

export class HttpError extends Error {
  constructor(public readonly status: number) {
    super(`NADORYA HTTP request failed with status ${status}`);
    this.name = "HttpError";
  }
}

export class Fetcher {
  private readonly origin: URL;

  constructor(
    baseUrl = DEFAULT_API_URL,
    private readonly fetchImpl: typeof fetch = fetch,
  ) {
    const url = new URL(baseUrl);
    if (
      !["http:", "https:"].includes(url.protocol) ||
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      url.pathname !== "/"
    ) {
      throw new Error("API base URL must be an HTTP(S) origin without credentials");
    }
    this.origin = url;
  }

  async getJson(path: string, signal?: AbortSignal): Promise<unknown> {
    const target = new URL(path, this.origin);
    if (target.origin !== this.origin.origin) throw new Error("Cross-origin request rejected");
    const timeout = AbortSignal.timeout(5000);
    const response = await this.fetchImpl(target, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      redirect: "error",
      signal: signal ? AbortSignal.any([timeout, signal]) : timeout,
    });
    if (!response.ok) throw new HttpError(response.status);
    return response.json();
  }
}

export class ApiClient {
  constructor(private readonly fetcher = new Fetcher()) {}
  async health(signal?: AbortSignal): Promise<HealthResponse> {
    return v.parse(HealthSchema, await this.fetcher.getJson(API_LIVENESS_PATH, signal));
  }
}
