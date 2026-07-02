import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { stormDoorAddition } from "@/lib/projects";

export const metadata: Metadata = {
  title: stormDoorAddition.seoTitle,
  description: stormDoorAddition.seoDescription,
  keywords: stormDoorAddition.seoKeywords,
  alternates: { canonical: stormDoorAddition.canonical },
  openGraph: {
    type: "article",
    title: stormDoorAddition.ogTitle,
    description: stormDoorAddition.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function StormDoorAdditionProjectPage() {
  return <ProjectPage data={stormDoorAddition} />;
}
