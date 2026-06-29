import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { twoTierBackyardDeck } from "@/lib/projects";

export const metadata: Metadata = {
  title: twoTierBackyardDeck.seoTitle,
  description: twoTierBackyardDeck.seoDescription,
  keywords: twoTierBackyardDeck.seoKeywords,
  alternates: { canonical: twoTierBackyardDeck.canonical },
  openGraph: {
    type: "article",
    title: twoTierBackyardDeck.ogTitle,
    description: twoTierBackyardDeck.ogDescription,
    images: ["/OG-image.png"],
  },
};

export default function TwoTierBackyardDeckProjectPage() {
  return <ProjectPage data={twoTierBackyardDeck} />;
}
