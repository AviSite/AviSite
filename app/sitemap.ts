import type { MetadataRoute } from "next";
import { allProjects } from "@/lib/projects";

const BASE = "https://aviexteriors.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const hubs = ["", "/decks", "/siding", "/windows"];
  const subServices = [
    "/decks/composite-decking",
    "/decks/custom-deck-building",
    "/decks/deck-repair-restoration",
    "/decks/deck-staining-sealing",
    "/decks/deck-railing-installation",
    "/decks/pergolas-covered-decks",
    "/decks/fencing-gates",
    "/siding/vinyl-siding",
    "/siding/insulated-siding",
    "/siding/fiber-cement-siding",
    "/siding/soffit-fascia-trim",
    "/siding/seamless-gutters",
    "/siding/siding-repair-replacement",
    "/windows/replacement-windows",
    "/windows/bay-bow-windows",
    "/windows/entry-doors",
    "/windows/patio-sliding-doors",
    "/windows/storm-doors",
  ];
  const projects = Object.values(allProjects).map(
    (p) => `/${p.hub}/projects/${p.slug}`,
  );
  const legal = ["/privacy"];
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
