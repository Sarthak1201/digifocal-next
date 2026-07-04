import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildFaqSchema, HOME_FAQS, OG_IMAGE } from "@/lib/schema";

const TITLE =
  "Digifocal IT Solutions | Business Automation & Custom Software Company";
const DESCRIPTION =
  "Digifocal IT Solutions is an automation and software solutions company in Thane & Mumbai, India. We deliver RPA, workflow automation, AI automation, custom software development, IT consulting, and IT talent solutions.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "business automation company India",
    "automation solutions Mumbai",
    "custom software development Thane",
    "RPA services India",
    "workflow automation company",
    "AI automation services",
    "enterprise software solutions",
    "IT consulting Mumbai",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1536, height: 1024, alt: "Digifocal IT Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqSchema(HOME_FAQS)),
        }}
      />
      <ClientPage />
    </>
  );
}
