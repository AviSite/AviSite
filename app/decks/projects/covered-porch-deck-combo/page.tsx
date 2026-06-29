import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { coveredPorchDeckCombo } from "@/lib/projects";

export const metadata: Metadata = {
  title: coveredPorchDeckCombo.seoTitle,
  description: coveredPorchDeckCombo.seoDescription,
  keywords: coveredPorchDeckCombo.seoKeywords,
  alternates: { canonical: coveredPorchDeckCombo.canonical },
  openGraph: {
    type: "article",
    title: coveredPorchDeckCombo.ogTitle,
    description: coveredPorchDeckCombo.ogDescription,
    images: ["/OG-image.png"],
  },
};

export default function CoveredPorchDeckComboProjectPage() {
  return <ProjectPage data={coveredPorchDeckCombo} />;
}
