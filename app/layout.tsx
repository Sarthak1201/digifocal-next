import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import { Providers } from "./providers";
import { ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, OG_IMAGE } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL("https://digifocal.in"),
  title: {
    default:
      "Digifocal IT Solutions | Business Automation & Custom Software Company",
    template: "%s | Digifocal IT Solutions",
  },
  description:
    "Digifocal IT Solutions is an automation and software solutions company in Thane & Mumbai, India. We deliver RPA, workflow automation, AI automation, custom software development, and IT consulting.",
  keywords: [
    "business automation company",
    "automation solutions",
    "custom software development company",
    "RPA services",
    "workflow automation",
    "AI automation services",
    "software solutions company India",
    "IT consulting Mumbai",
    "automation company Thane",
    "digital transformation services",
  ],
  applicationName: "Digifocal IT Solutions",
  authors: [{ name: "Digifocal IT Solutions", url: "https://digifocal.in" }],
  creator: "Digifocal IT Solutions",
  publisher: "Digifocal IT Solutions",
  category: "Technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: { canonical: "/" },
  icons: { icon: "/Dlogo.jpg" },
  other: {
    "google-adsense-account": "ca-pub-5896545782309702",
    "impact-site-verification": "f7e3cae6-3d83-48d8-b850-b86072c56c1e",
    "google-site-verification": "39XDSqfDULYD2h5hkUxAwj0-SlPqFWv_xF8N357jVPI",
  },
  openGraph: {
    siteName: "Digifocal IT Solutions",
    locale: "en_IN",
    title: "Digifocal IT Solutions | Business Automation & Custom Software Company",
    description:
      "Automation and software solutions company in Thane & Mumbai, India — RPA, workflow automation, AI automation, custom software development, and IT consulting.",
    type: "website",
    url: "https://digifocal.in/",
    images: [{ url: OG_IMAGE, width: 1536, height: 1024, alt: "Digifocal IT Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digifocal IT Solutions | Business Automation & Custom Software Company",
    description:
      "Automation and software solutions company in Thane & Mumbai, India — RPA, workflow automation, AI automation, custom software development, and IT consulting.",
    images: [OG_IMAGE],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <Script
          async
          strategy="afterInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5896545782309702"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}