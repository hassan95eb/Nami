import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { redirects } from "./vercel.json";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

// The static export relies on Vercel for HTTP redirects. Mirror the same rules in next dev.
export default function config(phase: string): NextConfig {
  if (phase !== PHASE_DEVELOPMENT_SERVER) return nextConfig;
  return {
    ...nextConfig,
    output: undefined,
    redirects: async () => redirects.map(rule => ({
      source: rule.source, destination: rule.destination, permanent: rule.permanent,
      has: rule.has?.map(condition => "key" in condition
        ? { type: "query" as const, key: condition.key, value: condition.value }
        : { type: "host" as const, value: condition.value }),
    })),
  };
}
