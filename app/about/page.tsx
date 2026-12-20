import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildBreadcrumbSchema, OG_IMAGE } from "@/lib/schema";

const TITLE = "About Digifocal IT Solutions | Automation & Software, Thane";
const DESCRIPTION =
  "Learn about Digifocal IT Solutions — a Thane-based automation and custom software company. Our mission, values, and the team helping businesses across India automate and grow.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "about Digifocal IT Solutions",
    "automation company Thane",
    "software company Mumbai",
    "IT services company India",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/about",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
]);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ClientPage />
    </>
  );
}
