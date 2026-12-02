import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Search engines and AI crawlers are all welcome. Full context for LLMs lives at /llms.txt and /LLM.txt.
const aiBots = [
  "GPTBot", "ChatGPT-User", "OAI-SearchBot", "Google-Extended", "anthropic-ai", "ClaudeBot", "Claude-Web",
  "PerplexityBot", "Applebot-Extended", "CCBot", "Bingbot", "FacebookBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...aiBots.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
