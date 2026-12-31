import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Emit a fully static site into `out/` so it can be served by GitHub Pages
   * without a Node.js server.
   */
  output: "export",

  /**
   * GitHub Pages serves `/about/` from `/about/index.html`, so every route is
   * exported with a trailing slash.
   */
  trailingSlash: true,

  /**
   * Next.js image optimisation needs a server. The profile photo is a plain
   * static file from `public/` instead.
   */
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
