import type { ReactElement } from "react";

/** Product-specific composition; Neshel-UI remains the preferred component system. */
export function BrandLogo({ width = 300 }: { width?: number }): ReactElement {
  return (
    <picture>
      <source media="(prefers-color-scheme: dark)" srcSet="/brand/nadorya-logo-dark.svg" />
      <img
        src="/brand/nadorya-logo-light.svg"
        width={width}
        height={Math.round((width * 164) / 708)}
        alt="NADORYA"
      />
    </picture>
  );
}
