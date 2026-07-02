import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { twoToneSidingStone } from "@/lib/projects";

export const metadata: Metadata = {
  title: twoToneSidingStone.seoTitle,
  description: twoToneSidingStone.seoDescription,
  keywords: twoToneSidingStone.seoKeywords,
  alternates: { canonical: twoToneSidingStone.canonical },
  openGraph: {
    type: "article",
    title: twoToneSidingStone.ogTitle,
    description: twoToneSidingStone.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function TwoToneSidingStoneProjectPage() {
  return <ProjectPage data={twoToneSidingStone} />;
}
