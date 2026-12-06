import type { NextConfig } from "next";

// User site (matteomeciani.github.io) is served from the domain root,
// so no basePath or assetPrefix: all URLs stay root-relative ("/_next/...").
const nextConfig: NextConfig = {
  output: "export",
  basePath: "",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
