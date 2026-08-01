import type { MetadataRoute } from "next";
import { allProjects } from "@/lib/projects";
import { allSubServices } from "@/lib/subservices";

const BASE = "https://aviexteriors.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const hubs = ["", "/decks", "/siding", "/windows"];
  // Derived from the same data as the nav/mega-menu, so a new sub-service page
  // lands in the sitemap automatically instead of a hand-maintained list.
  const subServices = Object.values(allSubServices).map(
    (s) => `/${s.hub}/${s.slug}`,
  );
  const projects = Object.values(allProjects).map(
    (p) => `/${p.hub}/projects/${p.slug}`,
  );
  const legal = ["/privacy", "/terms"];
  const now = new Date();
  return [...hubs, ...subServices, ...projects, ...legal].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency:
      path === "" ? "monthly" : legal.includes(path) ? "yearly" : "monthly",
    priority:
      path === "" ? 1 : hubs.includes(path) ? 0.8 : legal.includes(path) ? 0.3 : 0.7,
  }));
}
