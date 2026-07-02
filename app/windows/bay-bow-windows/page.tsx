import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { bayBowWindows } from "@/lib/subservices";

export const metadata: Metadata = {
  title: bayBowWindows.seoTitle,
  description: bayBowWindows.seoDescription,
  keywords: bayBowWindows.seoKeywords,
  alternates: { canonical: bayBowWindows.canonical },
  openGraph: {
    type: "website",
    title: bayBowWindows.ogTitle,
    description: bayBowWindows.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function BayBowWindowsPage() {
  return <SubServicePage data={bayBowWindows} />;
}
