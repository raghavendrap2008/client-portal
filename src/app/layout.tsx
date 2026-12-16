import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fraunces, Geist, Instrument_Serif, Playfair_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { WaDirect } from "@/components/wa-direct";
import { Craft } from "@/components/craft";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"] });
// Only the theme previews use these, so they load when a preview shows.
const space = Space_Grotesk({ variable: "--font-space", subsets: ["latin"], preload: false });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], preload: false });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], preload: false });
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", preload: false });

export const metadata: Metadata = {
  // Absolute links for share cards; Vercel sets this for its own domain.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")),
  title: "Raghavendra | Premium websites, built to your taste",
  description: "Pick your service, choose from 180 designs, tell your taste and send it to Raghavendra on WhatsApp. Premium websites with booking, maps, WhatsApp and social built in.",
  openGraph: {
    title: "Raghavendra | Premium websites, built to your taste",
    description: "Pick from 180 designs, choose your features and send your brief on WhatsApp.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#faf7f2" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable} ${space.variable} ${playfair.variable} ${bricolage.variable} ${instrument.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}<WaDirect /><Craft /></body>
    </html>
  );
}
