import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildBreadcrumbSchema, OG_IMAGE } from "@/lib/schema";

const TITLE = "Retail & E-commerce Software and Automation | Digifocal";
const DESCRIPTION =
  "Omnichannel commerce platforms, inventory automation, and retail IT consulting from Digifocal — helping retailers and e-commerce brands in India automate and scale.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "retail automation solutions India",
    "e-commerce software development",
    "inventory automation software",
    "omnichannel retail platform Mumbai",
  ],
  alternates: { canonical: "/industries/retail" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/industries/retail",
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
  { name: "Retail", path: "/industries/retail" },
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
