import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { fencing } from "@/lib/subservices";

export const metadata: Metadata = {
  title: fencing.seoTitle,
  description: fencing.seoDescription,
  keywords: fencing.seoKeywords,
  alternates: { canonical: fencing.canonical },
  openGraph: {
    type: "website",
    title: fencing.ogTitle,
    description: fencing.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function FencingPage() {
  return <SubServicePage data={fencing} />;
}
