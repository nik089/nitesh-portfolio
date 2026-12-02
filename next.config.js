/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Hide the Next.js "N" dev indicator badge (dev-only; errors are still shown).
  devIndicators: false,
  // Inline the (small, Tailwind) CSS into <head> so it doesn't block first paint on mobile.
  experimental: {
    inlineCss: true,
  },
};

module.exports = nextConfig;