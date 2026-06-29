import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { wraparoundHillsideDeck } from "@/lib/projects";

export const metadata: Metadata = {
  title: wraparoundHillsideDeck.seoTitle,
  description: wraparoundHillsideDeck.seoDescription,
  keywords: wraparoundHillsideDeck.seoKeywords,
  alternates: { canonical: wraparoundHillsideDeck.canonical },
  openGraph: {
    type: "article",
    title: wraparoundHillsideDeck.ogTitle,
    description: wraparoundHillsideDeck.ogDescription,
    images: ["/OG-image.png"],
  },
};

export default function WraparoundHillsideDeckProjectPage() {
  return <ProjectPage data={wraparoundHillsideDeck} />;
}
