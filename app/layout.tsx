import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { GlobeProvider } from "@/components/globe/globe-context";
import { PersistentGlobe } from "@/components/globe/persistent-globe";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll";
import { SiteHeader } from "@/components/layout/site-header";
import { PageTransition } from "@/components/layout/page-transition";
import { SiteFooter } from "@/components/layout/site-footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.blancoadvisory.com"),
  title: {
    default: "Blanco Advisory | Nathan White",
    template: "%s | Blanco Advisory",
  },
  description:
    "Nathan White, founder of Blanco Advisory in Fontana, California. Helping businesses get found online, explain what they do and make it easy to get in touch.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Blanco Advisory",
    title: "Blanco Advisory | Nathan White",
    description:
      "Founder-led AI visibility assessments, websites, technology and automation from Fontana, California.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blanco Advisory | Nathan White",
    description:
      "Helping businesses get found online, explain what they do and make it easy to get in touch.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body className="flex min-h-dvh flex-col bg-[#F2F4F6] text-[#344957] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-lg focus:bg-[#1C7896] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FFFFFF]"
        >
          Skip to main content
        </a>
        <GlobeProvider>
          <PersistentGlobe />
          <SmoothScrollProvider>
            <SiteHeader />
            <main id="main-content" className="relative z-10 flex flex-1 flex-col">
              <PageTransition>{children}</PageTransition>
            </main>
            <SiteFooter />
          </SmoothScrollProvider>
        </GlobeProvider>
      </body>
    </html>
  );
}
