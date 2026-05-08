import { MetadataRoute } from "next";

const SITE_URL = "https://toolsfordev.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const tools = [
    "json-formatter",
    "jwt-decoder",
    "password-generator",
    "uuid-generator",
    "base64-encoder",
  ];

  const toolUrls = tools.map((slug) => ({
    url: `${SITE_URL}/tools/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/tools`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    ...toolUrls,
  ];
}