import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildBreadcrumbSchema, OG_IMAGE } from "@/lib/schema";

const TITLE = "Industries We Serve | Automation & Software for Finance, Healthcare, Retail & Startups";
const DESCRIPTION =
  "Digifocal delivers automation and custom software solutions for finance, healthcare, retail, and startups across India — industry-specific platforms, integrations, and IT talent.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "industry automation solutions",
    "fintech software development India",
    "healthcare IT solutions Mumbai",
    "retail automation software",
    "startup software development",
  ],
  alternates: { canonical: "/industries" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/industries",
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
