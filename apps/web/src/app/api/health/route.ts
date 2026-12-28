import { DEFAULT_API_URL } from "@nadorya/core";
import { ApiClient, Fetcher } from "@nadorya/http-client";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const api = new ApiClient(new Fetcher(process.env.NADORYA_API_URL ?? DEFAULT_API_URL));
    const health = await api.health();
    return Response.json(health, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json(
      { status: "unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
