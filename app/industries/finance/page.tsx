import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildBreadcrumbSchema, OG_IMAGE } from "@/lib/schema";

const TITLE = "Banking & Fintech Software and Automation | Digifocal";
const DESCRIPTION =
  "Digital transformation, secure platforms, process automation, and IT talent solutions for banks, NBFCs, and fintech firms in Mumbai and across India.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "fintech software development company",
    "banking software solutions India",
    "NBFC digital transformation",
    "financial services automation Mumbai",
  ],
  alternates: { canonical: "/industries/finance" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/industries/finance",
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
  { name: "Finance", path: "/industries/finance" },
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
