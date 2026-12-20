import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildBreadcrumbSchema, OG_IMAGE } from "@/lib/schema";

const TITLE = "Healthcare Software & Automation | Digifocal IT Solutions";
const DESCRIPTION =
  "Healthcare software, EHR integrations, workflow automation and the Clinic OS clinic management system from Digifocal, for clinics, hospitals and healthtech firms in India.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "healthcare software development India",
    "EHR integration services",
    "hospital workflow automation",
    "healthtech IT consulting Mumbai",
  ],
  alternates: { canonical: "/industries/healthcare" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/industries/healthcare",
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
  { name: "Healthcare", path: "/industries/healthcare" },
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
