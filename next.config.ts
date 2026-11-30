import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // No Cloudflare Images binding: it is not needed and keeps the deploy free.
  images: { unoptimized: true },
  // A pnpm lockfile in the home folder would otherwise be taken as the workspace root.
  turbopack: { root: process.cwd() },
};

export default nextConfig;

// Gives `next dev` the Worker bindings from wrangler.jsonc (a local KV namespace for chart zips).
// If the local Workers runtime cannot start (it fails on some Windows setups), dev carries on
// without KV and downloads are served from the origin instead.
initOpenNextCloudflareForDev().catch((error: unknown) => {
  console.warn("[dev] Cloudflare bindings unavailable; running without KV:", (error as Error).message);
});
