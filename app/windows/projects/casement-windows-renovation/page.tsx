import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { casementWindowsRenovation } from "@/lib/projects";

export const metadata: Metadata = {
  title: casementWindowsRenovation.seoTitle,
  description: casementWindowsRenovation.seoDescription,
  keywords: casementWindowsRenovation.seoKeywords,
  alternates: { canonical: casementWindowsRenovation.canonical },
  openGraph: {
    type: "article",
    title: casementWindowsRenovation.ogTitle,
    description: casementWindowsRenovation.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function CasementWindowsRenovationProjectPage() {
  return <ProjectPage data={casementWindowsRenovation} />;
}
