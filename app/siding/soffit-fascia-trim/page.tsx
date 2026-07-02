import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { soffitFasciaTrim } from "@/lib/subservices";

export const metadata: Metadata = {
  title: soffitFasciaTrim.seoTitle,
  description: soffitFasciaTrim.seoDescription,
  keywords: soffitFasciaTrim.seoKeywords,
  alternates: { canonical: soffitFasciaTrim.canonical },
  openGraph: {
    type: "website",
    title: soffitFasciaTrim.ogTitle,
    description: soffitFasciaTrim.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function SoffitFasciaTrimPage() {
  return <SubServicePage data={soffitFasciaTrim} />;
}
