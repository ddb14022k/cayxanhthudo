import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import vercel from "./vercel.json";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default function config(phase: string): NextConfig {
  // Bản xuất tĩnh không chạy redirect (sửa vercel.json thì khởi động lại dev): trên mạng Vercel đọc vercel.json, khi chạy thử Next đọc cùng danh sách
  if (phase !== PHASE_DEVELOPMENT_SERVER) return { ...nextConfig, output: "export" };
  return {
    ...nextConfig,
    // Next tự thêm "/" cuối vì trailingSlash
    redirects: async () => vercel.redirects.map((r) => ({ ...r, source: r.source.replace(/\/$/, "") })),
  };
}
