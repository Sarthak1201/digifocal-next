import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildServiceSchema, buildBreadcrumbSchema, OG_IMAGE } from "@/lib/schema";

const TITLE = "Business Automation & RPA Services in Mumbai | Digifocal";
const DESCRIPTION =
  "Digifocal delivers RPA, business workflow automation, and AI-driven automation services in Mumbai, Thane & across India — eliminate manual work, cut costs, and scale operations.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "business automation services",
    "RPA services India",
    "robotic process automation company",
    "workflow automation services Mumbai",
    "AI automation company",
    "business process automation Thane",
    "automation consulting India",
  ],
  alternates: { canonical: "/services/automation" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/services/automation",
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

const serviceSchema = buildServiceSchema({
  name: "Business Automation & RPA Services",
  serviceType: "Business Process Automation",
  description: DESCRIPTION,
  path: "/services/automation",
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Automation", path: "/services/automation" },
]);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ClientPage />
    </>
  );
}
