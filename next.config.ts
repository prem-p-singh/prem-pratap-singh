import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://*.clarity.ms",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' https://fonts.gstatic.com",
      "connect-src 'self' https:",
      "frame-src https://challenges.cloudflare.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

// The CV form is shown in a window on premsingh.org. Only that site may frame it, and only this page.
const embedHeaders = securityHeaders
  .filter(({ key }) => key !== "X-Frame-Options")
  .map(({ key, value }) => ({
    key,
    value: value.replace(
      "frame-ancestors 'none'",
      "frame-ancestors https://premsingh.org https://www.premsingh.org"
    ),
  }));

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  async redirects() {
    // The CV used to be a public PDF; old links (LinkedIn, search results) now open the form.
    return ["/cv.pdf", "/Prem_Pratap_Singh_Resume.pdf"].map((source) => ({
      source,
      destination: "/cv",
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/((?!cv/embed$).*)",
        headers: securityHeaders,
      },
      {
        source: "/cv/embed",
        headers: embedHeaders,
      },
    ];
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

export default withMDX(nextConfig);
