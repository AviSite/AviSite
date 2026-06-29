import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { bayWindowCasementInstall } from "@/lib/projects";

export const metadata: Metadata = {
  title: bayWindowCasementInstall.seoTitle,
  description: bayWindowCasementInstall.seoDescription,
  keywords: bayWindowCasementInstall.seoKeywords,
  alternates: { canonical: bayWindowCasementInstall.canonical },
  openGraph: {
    type: "article",
    title: bayWindowCasementInstall.ogTitle,
    description: bayWindowCasementInstall.ogDescription,
    images: ["/OG-image.png"],
  },
};

export default function BayWindowCasementInstallProjectPage() {
  return <ProjectPage data={bayWindowCasementInstall} />;
}
