import type { MetadataRoute } from "next";

const BASE = "https://aviexteriors.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/decks", "/fencing", "/siding", "/windows"];
  const now = new Date();
  return routes.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
}
