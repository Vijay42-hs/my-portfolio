import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",  // <--- Tells Next.js to create a static HTML site
  images: {
    unoptimized: true, // <--- Required for GitHub Pages
  },
  /* config options here */
};

export default nextConfig;