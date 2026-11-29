import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 旧URL（第1稿）からの転送
  async redirects() {
    return [
      { source: "/voice", destination: "/staff", permanent: true },
      { source: "/voice/:slug", destination: "/staff/:slug", permanent: true },
      { source: "/company", destination: "/business#company", permanent: true },
      { source: "/recruit/jobs", destination: "/recruit#jobs", permanent: true },
    ];
  },
};

export default nextConfig;
