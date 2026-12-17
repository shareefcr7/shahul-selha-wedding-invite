import type { Metadata, Viewport } from "next";
import { Amiri, Great_Vibes, Cormorant_Garamond, Cinzel, Plus_Jakarta_Sans } from "next/font/google";
import { wedding, COUPLE_GROUP_IMAGES } from "@/config/weddingData";
import "./globals.css";

const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-amiri" });
const vibes = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-great-vibes" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

const title = `${wedding.groom.name} & ${wedding.bride.name} — Wedding Invitation`;
const description = `${wedding.dateLabel} · ${wedding.event} ${wedding.timeLabel} · ${wedding.venue.name}, ${wedding.venue.address}`;

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to your deployed URL so WhatsApp shows the preview image.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, images: [COUPLE_GROUP_IMAGES[0]], type: "website" },
};

export const viewport: Viewport = { themeColor: "#FAF7F2", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${amiri.variable} ${vibes.variable} ${cormorant.variable} ${cinzel.variable} ${jakarta.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
