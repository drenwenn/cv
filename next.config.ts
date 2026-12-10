import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export statique : génère du HTML dans out/, hébergeable sur GitHub Pages.
  output: "export",
  // CSS directement dans le <head> : une requête HTTP en moins.
  experimental: {
    inlineCss: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
