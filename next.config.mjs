/** @type {import('next').NextConfig} */
const security = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
];
const api = process.env.API_INTERNAL_URL || "http://localhost:5000";

export default {
  poweredByHeader: false,
  compress: true,
  output: "standalone",
  async headers() { return [{ source: "/:path*", headers: security }]; },
  // the browser only ever talks to this site; /api goes to the backend (nginx may also route it directly)
  async rewrites() { return [{ source: "/api/:path*", destination: `${api}/api/:path*` }]; },
};
