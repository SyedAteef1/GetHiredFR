import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep these out of the Turbopack bundle — they manage their own module loading
  // and break when inlined (pdfjs-dist has internal worker deps, pdf-parse needs @napi-rs/canvas).
  serverExternalPackages: ["pdf-parse", "pdfjs-dist", "unpdf"],
};

export default nextConfig;
