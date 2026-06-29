import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { trexCompositeDeckPergola } from "@/lib/projects";

export const metadata: Metadata = {
  title: trexCompositeDeckPergola.seoTitle,
  description: trexCompositeDeckPergola.seoDescription,
  keywords: trexCompositeDeckPergola.seoKeywords,
  alternates: { canonical: trexCompositeDeckPergola.canonical },
  openGraph: {
    type: "article",
    title: trexCompositeDeckPergola.ogTitle,
    description: trexCompositeDeckPergola.ogDescription,
    images: ["/OG-image.png"],
  },
};

export default function TrexCompositeDeckPergolaProjectPage() {
  return <ProjectPage data={trexCompositeDeckPergola} />;
}
