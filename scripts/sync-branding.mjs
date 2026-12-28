import { copyFile, mkdir, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const files = [
  ["branding/assets/logos/nadorya-logo-light.svg", "apps/web/public/brand/nadorya-logo-light.svg"],
  ["branding/assets/logos/nadorya-logo-dark.svg", "apps/web/public/brand/nadorya-logo-dark.svg"],
  ["branding/assets/icons/favicon.svg", "apps/web/public/brand/favicon.svg"],
  ["branding/tokens/nadorya.css", "apps/web/src/app/nadorya-brand.generated.css"],
];
for (const [source] of files) {
  const info = await stat(join(root, source)).catch(() => null);
  if (!info?.isFile()) {
    throw new Error(
      `Missing canonical brand asset: ${source}. Extract the NADORYA brand kit at the repository root.`,
    );
  }
}
for (const [source, target] of files) {
  const destination = join(root, target);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(join(root, source), destination);
}
console.log("Brand assets synchronized (canonical branding unchanged).");
