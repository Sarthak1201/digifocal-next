import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildServiceSchema, buildBreadcrumbSchema, OG_IMAGE } from "@/lib/schema";

const TITLE = "IT Staffing & Recruitment in Mumbai & Thane | Digifocal";
const DESCRIPTION =
  "Digifocal's IT recruitment and talent solutions connect elite tech professionals with top companies in Mumbai, Thane & across India — contract staffing, permanent hiring, and HR consulting.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "IT staffing company Mumbai",
    "IT recruitment agency Thane",
    "tech talent solutions India",
    "IT contract staffing services",
    "technology recruitment company Mumbai",
    "IT hiring partner India",
  ],
  alternates: { canonical: "/services/talent" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/services/talent",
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
  name: "IT Talent Solutions",
  serviceType: "IT Staffing and Recruitment",
  description: DESCRIPTION,
  path: "/services/talent",
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Talent Solutions", path: "/services/talent" },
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
