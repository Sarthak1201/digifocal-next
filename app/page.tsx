import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildFaqSchema, HOME_FAQS, OG_IMAGE } from "@/lib/schema";

const TITLE = "Digifocal IT Solutions | Automation & Software, Thane";
const DESCRIPTION =
  "Automation and software company in Thane & Mumbai: RPA and workflow automation, custom software, IT consulting and IT staffing, plus Clinic OS and Recruit AI.";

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
    images: [{ url: OG_IMAGE, width: 1200, height: 800, alt: "Digifocal IT Solutions" }],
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
