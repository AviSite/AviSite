import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { cedarDeckCafeLighting } from "@/lib/projects";

export const metadata: Metadata = {
  title: cedarDeckCafeLighting.seoTitle,
  description: cedarDeckCafeLighting.seoDescription,
  keywords: cedarDeckCafeLighting.seoKeywords,
  alternates: { canonical: cedarDeckCafeLighting.canonical },
  openGraph: {
    type: "article",
    title: cedarDeckCafeLighting.ogTitle,
    description: cedarDeckCafeLighting.ogDescription,
    images: ["/OG-image.png"],
  },
};

export default function CedarDeckCafeLightingProjectPage() {
  return <ProjectPage data={cedarDeckCafeLighting} />;
}
