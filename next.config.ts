import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
    ];
  },
  serverExternalPackages: ["nodemailer"],
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/work", destination: "/case-studies", permanent: true },
      // Launch-era project pages that now have their own case study (first match wins,
      // so these stay above the catch-all). carsanitar and gartdev fall through to the list.
      { source: "/work/abcrypto", destination: "/case-studies/abcrypto", permanent: true },
      { source: "/work/montare-panouri", destination: "/case-studies/montarepanouri", permanent: true },
      { source: "/work/simplevids-ai", destination: "/case-studies/simplevids", permanent: true },
      { source: "/work/:slug", destination: "/case-studies", permanent: true },
      // The guide "WordPress without a page builder" was rewritten under a new address.
      {
        source: "/guides/wordpress-without-page-builder",
        destination: "/guides/wordpress-site-broken-after-update",
        permanent: true,
      },
      {
        source: "/ro/ghiduri/wordpress-fara-page-builder",
        destination: "/ro/ghiduri/site-wordpress-stricat-dupa-actualizare",
        permanent: true,
      },
      { source: "/agency-partners", destination: "/about", permanent: true },
      { source: "/services", destination: "/", permanent: true },
      {
        source: "/services/wordpress-performance",
        destination: "/services/website-performance",
        permanent: true,
      },
      {
        source: "/services/wordpress-development",
        destination: "/services/website-development",
        permanent: true,
      },
      {
        source: "/services/woocommerce-development",
        destination: "/services/woocommerce-store",
        permanent: true,
      },
      {
        source: "/services/react-headless-development",
        destination: "/services/custom-development",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
