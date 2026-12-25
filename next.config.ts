import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // This app lives beside the old Vite build, which has its own lockfile.
  turbopack: { root: __dirname },
  images: { formats: ["image/avif", "image/webp"] },
  // The database is opened by path at runtime, which tracing cannot see.
  outputFileTracingIncludes: { "/**": ["./data/portfolio.db"] },
  // The old Vite build in draft/ is not part of this app.
  outputFileTracingExcludes: { "/**": ["./draft/**/*"] },
};

export default nextConfig;
