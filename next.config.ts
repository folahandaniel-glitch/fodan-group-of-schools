import type { NextConfig } from "next";

const baseHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];
const securityHeaders = [...baseHeaders, { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }];
// Voice notes need the microphone, on the Messages page only.
const chatHeaders = [...baseHeaders, { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=()" }];

const config: NextConfig = {
  poweredByHeader: false,
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  serverExternalPackages: ["@node-rs/argon2", "postgres", "mammoth"],
  async headers() {
    return [
      { source: "/((?!portal/chat).*)", headers: securityHeaders },
      { source: "/portal/chat", headers: chatHeaders },
      { source: "/portal/chat/:path*", headers: chatHeaders },
    ];
  },
};

export default config;
