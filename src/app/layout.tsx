import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  IBM_Plex_Sans_Arabic,
  Tajawal,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "VÉRA Events & Experiences | Luxury International Event Architecture",
    template: "%s | VÉRA Events & Experiences",
  },
  description:
    "VÉRA Events & Experiences is a fictional international luxury event planning and production house crafting architectural weddings, black-tie galas, and global corporate experiences.",
  keywords: [
    "luxury event management",
    "international wedding planner",
    "gala dinner production",
    "corporate summit design",
    "VÉRA Events & Experiences",
  ],
  openGraph: {
    title: "VÉRA Events & Experiences — We Create Moments That Matter.",
    description:
      "International luxury event planning, wedding architecture, gala production, and bespoke experiences (Demo Showcase).",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${cormorant.variable} ${jakarta.variable} ${ibmArabic.variable} ${tajawal.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-ivory text-charcoal selection:bg-champagne/30">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
