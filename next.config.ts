import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Next.js's built-in dev-mode indicator (a circular badge, bottom-left by
  // default) was being seen as a stray floating button. It's framework
  // tooling, not app code, and never ships to production — disabled here
  // just to keep local dev visually clean.
  devIndicators: false,
};

export default nextConfig;
