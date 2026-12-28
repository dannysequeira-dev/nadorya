"use client";
import { useQuery } from "@tanstack/react-query";

async function checkHealth(): Promise<boolean> {
  const response = await fetch("/api/health", { cache: "no-store" });
  return response.ok;
}

export function HealthStatus() {
  const { data, isPending, isFetching, isError, refetch } = useQuery({
    queryKey: ["api-liveness"],
    queryFn: checkHealth,
  });
  const text = isPending ? "Checking…" : isError || !data ? "API unavailable" : "API responding";
  return (
    <section className="status">
      <h2>API liveness</h2>
      <p role="status" className="status-value">
        {text}
      </p>
      <button type="button" disabled={isFetching} onClick={() => void refetch()}>
        Check again
      </button>
      <p>This verifies the API process, not database readiness.</p>
    </section>
  );
}
