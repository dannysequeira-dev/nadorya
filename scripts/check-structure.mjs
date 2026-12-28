import { access, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
const root = fileURLToPath(new URL("../", import.meta.url));
const required = [
  "LICENSE",
  "README.md",
  "CODE_OF_CONDUCT.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "AGENTS.md",
  "Cargo.lock",
  "pnpm-lock.yaml",
  "uv.lock",
  "packages/contracts/openapi.yaml",
  "packages/contracts/fixtures/health-live.json",
  "branding/assets/logos/nadorya-logo-light.svg",
  "branding/assets/logos/nadorya-logo-dark.svg",
  "branding/tokens/nadorya.css",
];
for (const path of required) await access(join(root, path));
const fixture = JSON.parse(
  await readFile(join(root, "packages/contracts/fixtures/health-live.json"), "utf8"),
);
if (fixture.status !== "ok" || fixture.service !== "nadorya-api")
  throw new Error("Unexpected canonical contract fixture");
console.log("Foundation structure and fixture verified.");
