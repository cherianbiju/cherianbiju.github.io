import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  // Static export for GitHub Pages (outputs to ./out)
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default config;
