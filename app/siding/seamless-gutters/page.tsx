import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { seamlessGutters } from "@/lib/subservices";

export const metadata: Metadata = {
  title: seamlessGutters.seoTitle,
  description: seamlessGutters.seoDescription,
  keywords: seamlessGutters.seoKeywords,
  alternates: { canonical: seamlessGutters.canonical },
  openGraph: {
    type: "website",
    title: seamlessGutters.ogTitle,
    description: seamlessGutters.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function SeamlessGuttersPage() {
  return <SubServicePage data={seamlessGutters} />;
}
