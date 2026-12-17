import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — Netlify serves the folder, no server runtime, and the
  // hand-written pages already in public/ (offer pages, audit tool) keep
  // their existing URLs untouched.
  output: "export",
  // Existing URLs are /about/, /services/, /contact/ — keep the slash so
  // nothing 404s and no redirects are needed.
  trailingSlash: true,
  // Photos come as ready-made smaller copies (scripts/build-images.mjs); there
  // is no image server. These widths match the copies.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [320, 480, 640, 828, 1080, 1600],
    imageSizes: [160],
  },
};

export default nextConfig;
