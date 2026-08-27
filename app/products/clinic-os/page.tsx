import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildBreadcrumbSchema, buildFaqSchema, SITE_URL } from "@/lib/schema";
import { CLINIC_OS_FAQS } from "@/data/productFaqs";

const TITLE = "Clinic OS – Clinic Management Software | Digifocal";
const DESCRIPTION =
  "Manage clinic appointments, WhatsApp reminders, patient follow-up, billing, receipts and reports in one connected system with Digifocal Clinic OS.";
const PATH = "/products/clinic-os";
const IMAGE = `${SITE_URL}/products/clinic-os-hero.png`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "clinic management software India",
    "dental clinic software",
    "clinic appointment software",
    "WhatsApp appointment reminders",
    "clinic billing software",
    "AI receptionist for clinics",
    "patient recall software",
  ],
  alternates: { canonical: PATH },
  authors: [{ name: "Digifocal product team", url: SITE_URL }],
  category: "Clinic management software",
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    type: "website",
    images: [{ url: "/products/clinic-os-hero.png", width: 1536, height: 1024, alt: "Clinic OS on tablet and phone" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/products/clinic-os-hero.png"],
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${SITE_URL}${PATH}#software`,
  name: "Clinic OS",
  alternateName: "Digifocal Clinic OS",
  applicationCategory: "HealthApplication",
  applicationSubCategory: "Clinic Management Software",
  operatingSystem: "Web",
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  image: IMAGE,
  screenshot: [
    IMAGE,
    `${SITE_URL}/products/clinic-appointments.jpg`,
    `${SITE_URL}/products/clinic-whatsapp.jpg`,
    `${SITE_URL}/products/clinic-billing.jpg`,
  ],
  featureList: [
    "Live clinic appointment calendar",
    "WhatsApp booking confirmations and reminders",
    "Clinic billing, payments and receipts",
    "Patient follow-up and recall workflows",
    "Clinic activity and collection reports",
    "Optional AI voice receptionist",
  ],
  audience: { "@type": "BusinessAudience", name: "Dental clinics, medical clinics and multi-doctor practices" },
  provider: { "@id": `${SITE_URL}/#organization` },
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}${PATH}#webpage`,
  url: `${SITE_URL}${PATH}`,
  name: TITLE,
  description: DESCRIPTION,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}${PATH}#software` },
  primaryImageOfPage: { "@type": "ImageObject", url: IMAGE },
  dateModified: "2026-08-27",
  inLanguage: "en-IN",
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Clinic OS", path: "/products/clinic-os" },
]);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(CLINIC_OS_FAQS)) }} />
      <ClientPage />
    </>
  );
}
