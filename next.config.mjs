/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep verification builds separate from a running development server.
  distDir: process.env.JADEED_BUILD_DIR || ".next",
  // In the application preview the floating dev menu sits on the fixed Back button.
  devIndicators: false, // development badge only: it sat on top of the hero film controls
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/website-pricing", destination: "/pricing", permanent: false },
      {
        source: "/for/:path*",
        destination: "/industries/:path*",
        permanent: true,
      },
      // No case-study index yet; the portfolio lists them.
      {
        source: "/case-studies",
        destination: "/portfolio",
        permanent: false,
      },
      // Industry pages merged into the page they duplicated.
      {
        source: "/industries/seo-for-cleaning-companies",
        destination: "/industries/seo-for-cleaners",
        permanent: true,
      },
      {
        source: "/industries/google-ads-for-local-services",
        destination: "/services/digital-advertising",
        permanent: true,
      },
      {
        source: "/industries/websites-for-local-service-businesses",
        destination: "/services/web-development",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
