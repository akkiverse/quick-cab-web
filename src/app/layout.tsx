import type { Metadata, Viewport } from "next";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/600.css";
import "@fontsource/mukta/700.css";
import "@fontsource/tiro-devanagari-hindi/400.css";
import "./globals.css";
import { BookingSheet } from "@/components/booking/BookingSheet";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { PrototypeBanner } from "@/components/layout/PrototypeBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";
import { siteConfig } from "@/data/siteConfig";
import { robotsFor } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: siteConfig.brandName, template: `%s | ${siteConfig.brandName}` },
  description: siteConfig.tagline,
  applicationName: siteConfig.brandName,
  robots: robotsFor(false),
  formatDetection: { telephone: false },
  ...(siteConfig.searchConsoleVerification || siteConfig.bingVerification
    ? {
        verification: {
          google: siteConfig.searchConsoleVerification ?? undefined,
          other: siteConfig.bingVerification ? { "msvalidate.01": siteConfig.bingVerification } : undefined,
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#0F172A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body className="flex min-h-dvh flex-col pb-[76px] antialiased md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
        >
          Skip to content
        </a>
        <PrototypeBanner />
        <AnnouncementBar />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <StickyMobileBar />
        <FloatingWhatsApp />
        <BookingSheet />
      </body>
    </html>
  );
}
