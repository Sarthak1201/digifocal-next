import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildServiceSchema, buildBreadcrumbSchema, OG_IMAGE } from "@/lib/schema";

const TITLE = "Custom Software Development, Mumbai & Thane | Digifocal";
const DESCRIPTION =
  "Digifocal builds custom software solutions — web applications, mobile apps, full-stack development, and unified digital platforms engineered for scale. Based in Thane & Mumbai, serving all of India.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "custom software development company",
    "software solutions company India",
    "web application development Mumbai",
    "mobile app development Thane",
    "full stack development services",
    "enterprise software development India",
    "custom software company Mumbai",
  ],
  alternates: { canonical: "/services/software-solutions" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/services/software-solutions",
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
  name: "Custom Software Development",
  serviceType: "Software Development",
  description: DESCRIPTION,
  path: "/services/software-solutions",
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Software Solutions", path: "/services/software-solutions" },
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
