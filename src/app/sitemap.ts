import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/llms.txt`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/Nitesh_Yadav_Senior_Frontend_Developer.pdf`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];
}
