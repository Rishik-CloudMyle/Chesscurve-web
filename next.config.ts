import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js blocks cross-origin requests to dev-only assets by default —
  // that's the 403s on _next/static/chunks/*.js and the failed HMR
  // websocket when the dev server is opened from a LAN/VM-bridge IP
  // instead of localhost. Add the origin you actually browse from here.
  allowedDevOrigins: ["192.168.96.1"],

  // One official address: www.chesscurve.com → chesscurve.com (permanent).
  // Both hosts used to serve the full site, so Google listed them as two
  // separate sites with two different favicons. Matches only the literal www
  // host, so it can never loop on the apex domain.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.chesscurve.com" }],
        destination: "https://chesscurve.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
