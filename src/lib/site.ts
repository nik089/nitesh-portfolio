/**
 * Public address of the deployed portfolio. Used for canonical URLs, sitemap,
 * robots.txt, Open Graph and structured data.
 * Set NEXT_PUBLIC_SITE_URL in your hosting provider (e.g. https://niteshyadav.dev).
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const siteTitle = "Nitesh Yadav | Senior Frontend Developer (Angular, React, Next.js)";
export const siteDescription =
  "Nitesh Yadav is a Senior Frontend Developer (Angular, React, Next.js) in Noida, India, with 4.5+ years building accessible, high-performance apps for e-Governance, fintech and e-commerce. Led frontend for the UX4G Design System project (NeGD, MeitY) and built the UX4G MCP Server for AI coding agents.";
export const shortDescription =
  "Senior Frontend Developer building accessible Angular, React & Next.js platforms for Government of India; led frontend for the UX4G Design System project.";
