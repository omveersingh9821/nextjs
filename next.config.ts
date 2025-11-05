import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true, // No use of adding useCallback, useMemo
  experimental: {
    turbopackFileSystemCacheForDev: true,
  }
};

export default nextConfig;
