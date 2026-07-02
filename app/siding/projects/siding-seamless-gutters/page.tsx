import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { sidingSeamlessGutters } from "@/lib/projects";

export const metadata: Metadata = {
  title: sidingSeamlessGutters.seoTitle,
  description: sidingSeamlessGutters.seoDescription,
  keywords: sidingSeamlessGutters.seoKeywords,
  alternates: { canonical: sidingSeamlessGutters.canonical },
  openGraph: {
    type: "article",
    title: sidingSeamlessGutters.ogTitle,
    description: sidingSeamlessGutters.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function SidingSeamlessGuttersProjectPage() {
  return <ProjectPage data={sidingSeamlessGutters} />;
}
