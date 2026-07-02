import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { slidingPatioDoorReplacement } from "@/lib/projects";

export const metadata: Metadata = {
  title: slidingPatioDoorReplacement.seoTitle,
  description: slidingPatioDoorReplacement.seoDescription,
  keywords: slidingPatioDoorReplacement.seoKeywords,
  alternates: { canonical: slidingPatioDoorReplacement.canonical },
  openGraph: {
    type: "article",
    title: slidingPatioDoorReplacement.ogTitle,
    description: slidingPatioDoorReplacement.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function SlidingPatioDoorReplacementProjectPage() {
  return <ProjectPage data={slidingPatioDoorReplacement} />;
}
