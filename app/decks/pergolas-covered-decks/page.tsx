import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { pergolas } from "@/lib/subservices";

export const metadata: Metadata = {
  title: pergolas.seoTitle,
  description: pergolas.seoDescription,
  keywords: pergolas.seoKeywords,
  alternates: { canonical: pergolas.canonical },
  openGraph: {
    type: "website",
    title: pergolas.ogTitle,
    description: pergolas.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function PergolasPage() {
  return <SubServicePage data={pergolas} />;
}
