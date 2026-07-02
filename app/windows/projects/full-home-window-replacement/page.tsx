import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { fullHomeWindowReplacement } from "@/lib/projects";

export const metadata: Metadata = {
  title: fullHomeWindowReplacement.seoTitle,
  description: fullHomeWindowReplacement.seoDescription,
  keywords: fullHomeWindowReplacement.seoKeywords,
  alternates: { canonical: fullHomeWindowReplacement.canonical },
  openGraph: {
    type: "article",
    title: fullHomeWindowReplacement.ogTitle,
    description: fullHomeWindowReplacement.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function FullHomeWindowReplacementProjectPage() {
  return <ProjectPage data={fullHomeWindowReplacement} />;
}
