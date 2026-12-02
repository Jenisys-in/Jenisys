/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: ".next",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  env: {
    GOOGLE_CREDENTIALS: process.env.GOOGLE_CREDENTIALS,
    EMAIL_USER: process.env.EMAIL_USER,
    EMAIL_PASS: process.env.EMAIL_PASS,
  },
  async redirects() {
    const to = (source, destination) => ({ source, destination, permanent: true });
    return [
      to("/services/ai-ml", "/services/ai-automation"),
      to("/services/web-development", "/services/mvp-development"),
      to("/services/mobile-development", "/services/mvp-development"),
      to("/services/cloud-solutions", "/services/mvp-development"),
      to("/services/Custom-Software-Development", "/services/mvp-development"),
      to("/services/custom-software-development", "/services/mvp-development"),
      to("/services/IT-consulting", "/services/discovery-sprint"),
      to("/services/it-consulting", "/services/discovery-sprint"),
      to("/services/Maintenance", "/services/support"),
      to("/services/maintenance", "/services/support"),
      to("/industries", "/services"),
      to("/startup-partnership", "/services/mvp-development"),
      to("/quote", "/contact"),
      // Retired generic 2025 articles (planning/05, stage 4): sent to the closest live page.
      to("/blog/digital-transformation-fortune-500", "/blog"),
      to("/blog/cybersecurity-trends-cto-2025", "/blog"),
      to("/blog/future-ai-business-2025", "/services/ai-automation"),
      to("/blog/cloud-migration-strategies-startups", "/services/mvp-development"),
      to("/blog/scalable-react-applications-guide", "/services/mvp-development"),
      to("/blog/api-design-principles-modern-web", "/services/mvp-development"),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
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
            value: "DENY", // Prevents clickjacking
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff", // Prevents MIME type sniffing
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
          {
            key: "Content-Security-Policy",
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://cdn.jsdelivr.net https://assets.apollo.io https://static.cloudflareinsights.com https://app.cal.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: blob: https://www.jenisys.in https://cdn.jsdelivr.net https://*.google-analytics.com https://www.googletagmanager.com https://images.unsplash.com; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.apollo.io https://cloudflareinsights.com https://app.cal.com; frame-src 'self' https://app.cal.com https://cal.com;",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
