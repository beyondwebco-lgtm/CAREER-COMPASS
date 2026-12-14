import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  getPersonJsonLd,
  getProfessionalServiceJsonLd,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/data/site";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Pick My Career | Career Counsellor in Chittoor",
    template: "%s | Pick My Career",
  },
  description:
    "Discover your potential with Lakshmi Prasad K S. Explore career counselling, psychometric assessments, guidance after 10th and Intermediate, competitive exam guidance and college selection in Chittoor.",
  applicationName: SITE_CONFIG.brandName,
  authors: [{ name: SITE_CONFIG.consultantName }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: "/images/brand/og-share.webp",
        width: 1200,
        height: 630,
        alt: "Pick My Career — Your Potential. Your Passion. Your Right Career.",
      },
    ],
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
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-ink">
        <JsonLd data={getPersonJsonLd()} />
        <JsonLd data={getProfessionalServiceJsonLd()} />
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingActions />
        </MotionProvider>
      </body>
    </html>
  );
}
