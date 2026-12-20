import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildBreadcrumbSchema, OG_IMAGE } from "@/lib/schema";

const TITLE = "MVP Development & Startup Software | Digifocal";
const DESCRIPTION =
  "MVP development, scalable architecture, automation, and tech-team building for ambitious startups — Digifocal helps founders in Mumbai, Thane & across India ship faster.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "MVP development company India",
    "startup software development Mumbai",
    "startup tech team building",
    "scalable software architecture services",
  ],
  alternates: { canonical: "/industries/startups" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/industries/startups",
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
  { name: "Industries", path: "/industries" },
  { name: "Startups", path: "/industries/startups" },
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
