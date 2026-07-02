import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { fullHomeVinylReSide } from "@/lib/projects";

export const metadata: Metadata = {
  title: fullHomeVinylReSide.seoTitle,
  description: fullHomeVinylReSide.seoDescription,
  keywords: fullHomeVinylReSide.seoKeywords,
  alternates: { canonical: fullHomeVinylReSide.canonical },
  openGraph: {
    type: "article",
    title: fullHomeVinylReSide.ogTitle,
    description: fullHomeVinylReSide.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function FullHomeVinylReSideProjectPage() {
  return <ProjectPage data={fullHomeVinylReSide} />;
}
