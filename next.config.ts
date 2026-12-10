import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export statique : génère du HTML dans out/, hébergeable sur GitHub Pages.
  output: "export",
  // Le site est servi sur https://drenwenn.github.io/cv/ : les fichiers JS et CSS sont préfixés par /cv.
  basePath: "/cv",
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
