import type { NextConfig } from "next";
const config: NextConfig = {
  transpilePackages: ["@nadorya/core", "@nadorya/http-client", "@nadorya/ui"],
  poweredByHeader: false,
};
export default config;
