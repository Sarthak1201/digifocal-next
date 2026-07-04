import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { Suspense } from "react";
import { buildBreadcrumbSchema, OG_IMAGE } from "@/lib/schema";

const TITLE = "Contact Digifocal | Automation & Software Solutions in Thane, Mumbai";
const DESCRIPTION =
  "Get in touch with Digifocal IT Solutions for business automation, custom software development, IT consulting, and IT talent solutions. Call +91-9892571003 or email alliance@digifocal.in.";

export const metadata: Metadata = {
  title: TITLE,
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
      <Suspense>
        <ClientPage />
      </Suspense>
    </>
  );
}
