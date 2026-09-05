import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js blocks cross-origin requests to dev-only assets by default —
  // that's the 403s on _next/static/chunks/*.js and the failed HMR
  // websocket when the dev server is opened from a LAN/VM-bridge IP
  // instead of localhost. Add the origin you actually browse from here.
  allowedDevOrigins: ["192.168.96.1"],
};

export default nextConfig;
