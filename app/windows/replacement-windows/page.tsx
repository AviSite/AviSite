import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { replacementWindows } from "@/lib/subservices";

export const metadata: Metadata = {
  title: replacementWindows.seoTitle,
  description: replacementWindows.seoDescription,
  keywords: replacementWindows.seoKeywords,
  alternates: { canonical: replacementWindows.canonical },
  openGraph: {
    type: "website",
    title: replacementWindows.ogTitle,
    description: replacementWindows.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function ReplacementWindowsPage() {
  return <SubServicePage data={replacementWindows} />;
}
