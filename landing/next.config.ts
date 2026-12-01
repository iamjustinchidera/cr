import type { NextConfig } from "next";

const next = {
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  experimental: { optimizePackageImports: ["framer-motion", "wagmi", "viem"] },
  webpack: (c: any) => {
    c.externals = [...(c.externals || []), "pino-pretty", "lokijs", "encoding", "@react-native-async-storage/async-storage", "react-native"];
    return c;
  },
} as NextConfig;

export default next;
