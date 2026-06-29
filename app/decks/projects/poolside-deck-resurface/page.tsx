import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { poolsideDeckResurface } from "@/lib/projects";

export const metadata: Metadata = {
  title: poolsideDeckResurface.seoTitle,
  description: poolsideDeckResurface.seoDescription,
  keywords: poolsideDeckResurface.seoKeywords,
  alternates: { canonical: poolsideDeckResurface.canonical },
  openGraph: {
    type: "article",
    title: poolsideDeckResurface.ogTitle,
    description: poolsideDeckResurface.ogDescription,
    images: ["/OG-image.png"],
  },
};

export default function PoolsideDeckResurfaceProjectPage() {
  return <ProjectPage data={poolsideDeckResurface} />;
}
