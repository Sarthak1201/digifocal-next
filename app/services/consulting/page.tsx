import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildServiceSchema, buildBreadcrumbSchema, OG_IMAGE } from "@/lib/schema";

const TITLE = "IT & Management Consulting in Mumbai & Thane | Digifocal";
const DESCRIPTION =
  "IT and management consulting from Digifocal: business strategy, digital transformation, organisational design, risk and process optimisation for companies in Mumbai, Thane and India.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "IT consulting services Mumbai",
    "digital transformation consulting India",
    "technology consulting company",
    "IT strategy consulting",
    "management consulting Thane",
    "enterprise architecture consulting India",
  ],
  alternates: { canonical: "/services/consulting" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/services/consulting",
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
  name: "IT & Management Consulting",
  serviceType: "IT Consulting",
  description: DESCRIPTION,
  path: "/services/consulting",
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Consulting", path: "/services/consulting" },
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
