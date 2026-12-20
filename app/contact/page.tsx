import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildBreadcrumbSchema, OG_IMAGE } from "@/lib/schema";

const TITLE = "Contact Digifocal IT Solutions | Thane, Mumbai";
const DESCRIPTION =
  "Contact Digifocal IT Solutions in Thane for automation, custom software, IT consulting and IT staffing. Call +91-9892571003 or email alliance@digifocal.in.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "contact Digifocal",
    "automation company contact Thane",
    "software development quote Mumbai",
    "IT consulting enquiry India",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/contact",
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
  { name: "Contact", path: "/contact" },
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
