import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Providers } from "./providers";
import "./nadorya-brand.generated.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "NADORYA",
  description: "Every vision needs direction.",
  icons: { icon: "/brand/favicon.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
