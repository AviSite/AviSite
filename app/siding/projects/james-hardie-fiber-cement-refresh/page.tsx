import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { jamesHardieFiberCementRefresh } from "@/lib/projects";

export const metadata: Metadata = {
  title: jamesHardieFiberCementRefresh.seoTitle,
  description: jamesHardieFiberCementRefresh.seoDescription,
  keywords: jamesHardieFiberCementRefresh.seoKeywords,
  alternates: { canonical: jamesHardieFiberCementRefresh.canonical },
  openGraph: {
    type: "article",
    title: jamesHardieFiberCementRefresh.ogTitle,
    description: jamesHardieFiberCementRefresh.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function JamesHardieFiberCementRefreshProjectPage() {
  return <ProjectPage data={jamesHardieFiberCementRefresh} />;
}
