import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // Static HTML for crawlable tool and use-case pages.
};

export default nextConfig;
