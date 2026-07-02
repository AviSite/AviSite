import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { steelEntryDoorSidelights } from "@/lib/projects";

export const metadata: Metadata = {
  title: steelEntryDoorSidelights.seoTitle,
  description: steelEntryDoorSidelights.seoDescription,
  keywords: steelEntryDoorSidelights.seoKeywords,
  alternates: { canonical: steelEntryDoorSidelights.canonical },
  openGraph: {
    type: "article",
    title: steelEntryDoorSidelights.ogTitle,
    description: steelEntryDoorSidelights.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function SteelEntryDoorSidelightsProjectPage() {
  return <ProjectPage data={steelEntryDoorSidelights} />;
}
