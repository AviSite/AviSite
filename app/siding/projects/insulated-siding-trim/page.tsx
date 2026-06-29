import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { insulatedSidingTrim } from "@/lib/projects";

export const metadata: Metadata = {
  title: insulatedSidingTrim.seoTitle,
  description: insulatedSidingTrim.seoDescription,
  keywords: insulatedSidingTrim.seoKeywords,
  alternates: { canonical: insulatedSidingTrim.canonical },
  openGraph: {
    type: "article",
    title: insulatedSidingTrim.ogTitle,
    description: insulatedSidingTrim.ogDescription,
    images: ["/OG-image.png"],
  },
};

export default function InsulatedSidingTrimProjectPage() {
  return <ProjectPage data={insulatedSidingTrim} />;
}
