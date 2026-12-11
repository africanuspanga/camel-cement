import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ContactClickTracker } from "@/components/site/contact-click-tracker";
import { JsonLd, siteJsonLd } from "@/lib/seo";
import { DEFAULT_SHARE_IMAGE } from "@/lib/metadata";
import { site } from "@/lib/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  // Always the production origin, so canonicals and share URLs never point
  // at a preview deployment, localhost or the redirecting non-www host.
  metadataBase: new URL(site.url),
  title: {
    default: "Camel Cement Tanzania | We Build Stronger",
    template: "%s | Camel Cement",
  },
  description:
    "Discover Camel Cement products for homes, commercial construction and infrastructure. Compare cement grades, calculate materials, find a dealer and request a quote.",
  // Fallbacks for pages that don't use pageMetadata() (e.g. the 404 page).
  openGraph: {
    siteName: site.name,
    locale: "en_TZ",
    type: "website",
    images: [DEFAULT_SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_SHARE_IMAGE.url],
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
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster position="bottom-right" />
        <JsonLd data={siteJsonLd()} />
        {/* Phone, WhatsApp and email taps feed both GA and Admin → Analytics. */}
        <ContactClickTracker />
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        ) : null}
      </body>
    </html>
  );
}
