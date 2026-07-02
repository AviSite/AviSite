import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { stormDamageSidingReplacement } from "@/lib/projects";

export const metadata: Metadata = {
  title: stormDamageSidingReplacement.seoTitle,
  description: stormDamageSidingReplacement.seoDescription,
  keywords: stormDamageSidingReplacement.seoKeywords,
  alternates: { canonical: stormDamageSidingReplacement.canonical },
  openGraph: {
    type: "article",
    title: stormDamageSidingReplacement.ogTitle,
    description: stormDamageSidingReplacement.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function StormDamageSidingReplacementProjectPage() {
  return <ProjectPage data={stormDamageSidingReplacement} />;
}
