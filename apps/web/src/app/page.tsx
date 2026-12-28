import { BrandLogo } from "@nadorya/ui";
import { HealthStatus } from "./health-status";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <BrandLogo />
        <h1>Every vision needs direction.</h1>
        <p>AI-native engineering project management.</p>
      </section>
      <HealthStatus />
      <small>Foundation · pre-alpha. Project management capabilities are not yet enabled.</small>
    </main>
  );
}
