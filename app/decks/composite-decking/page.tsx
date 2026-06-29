import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { compositeDecking } from "@/lib/subservices";

export const metadata: Metadata = {
  title: compositeDecking.seoTitle,
  description: compositeDecking.seoDescription,
  keywords: compositeDecking.seoKeywords,
  alternates: { canonical: compositeDecking.canonical },
  openGraph: {
    type: "website",
    title: compositeDecking.ogTitle,
    description: compositeDecking.ogDescription,
    images: ["/OG-image.png"],
  },
};

export default function CompositeDeckingPage() {
  return <SubServicePage data={compositeDecking} />;
}
