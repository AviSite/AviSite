import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed, Space_Grotesk } from "next/font/google";
import "./globals.css";
import ScrollReveal from "@/components/ScrollReveal";

// Self-hosted via next/font — no render-blocking <link>, no layout shift.
// Each exposes a CSS variable consumed by inline styles / globals.css.
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});
const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aviexteriors.com"),
  title: {
    default:
      "Decks, Siding, Fencing & Windows | AVI Exteriors — Levittown & Bucks County, PA",
    template: "%s",
  },
  description:
    "AVI Exteriors LLC builds custom decks, fencing, energy-smart siding and replacement windows & doors for homeowners across Levittown, Bucks County, Philadelphia & South Jersey. Licensed, insured, written warranty. Free estimates.",
  robots: { index: true, follow: true },
  icons: { icon: "/logo.png" },
  openGraph: {
    type: "website",
    images: ["/OG-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/OG-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${barlowCondensed.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        {/* US local-business geo signals (from the design helmet) */}
        <meta name="geo.region" content="US-PA" />
        <meta name="geo.placename" content="Bucks County & South Jersey" />
        <meta name="geo.position" content="40.1551;-74.8496" />
        <meta name="ICBM" content="40.1551, -74.8496" />
        {/* Arm the soft-entrance animations pre-paint, but only when the
            visitor hasn't asked for reduced motion — avoids any flash of
            hidden content for no-JS / reduced-motion users. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('avi-anim')}}catch(e){}",
          }}
        />
      </head>
      <body style={{ fontFamily: "var(--font-barlow),sans-serif" }}>
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
