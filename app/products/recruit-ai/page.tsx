import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildBreadcrumbSchema, buildFaqSchema, SITE_URL } from "@/lib/schema";
import { RECRUIT_AI_FAQS } from "@/data/productFaqs";

const TITLE = "Recruit AI – AI CV Screening Software | Digifocal";
const DESCRIPTION =
  "Screen CVs with recruiter-defined skills, rank candidate fit and create client-ready shortlists faster with Digifocal Recruit AI recruitment software.";
const PATH = "/products/recruit-ai";
const IMAGE = `${SITE_URL}/products/recruit-ai-hero.png`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "AI recruitment software India",
    "AI CV screening software",
    "candidate shortlisting software",
    "resume screening automation",
    "recruitment workflow automation",
    "AI recruiter tool",
    "CV formatting software",
  ],
  alternates: { canonical: PATH },
  authors: [{ name: "Digifocal product team", url: SITE_URL }],
  category: "AI recruitment software",
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    type: "website",
    images: [{ url: "/products/recruit-ai-hero.png", width: 1536, height: 1024, alt: "Digifocal Recruit AI on laptop and tablet" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/products/recruit-ai-hero.png"],
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${SITE_URL}${PATH}#software`,
  name: "Digifocal Recruit AI",
  alternateName: "Recruit AI",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "AI Recruitment Software",
  operatingSystem: "Web",
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  image: IMAGE,
  screenshot: [
    IMAGE,
    `${SITE_URL}/products/recruit-jobs.jpg`,
    `${SITE_URL}/products/recruit-screening-brief.jpg`,
    `${SITE_URL}/products/recruit-results.jpg`,
  ],
  featureList: [
    "Collect CVs from a connected mailbox",
    "Extract role skills from job descriptions",
    "Apply recruiter-defined mandatory skills",
    "Rank candidates by fit and must-have coverage",
    "Create consistent client-ready CV profiles",
    "Private local or cloud deployment",
  ],
  audience: { "@type": "BusinessAudience", name: "Recruitment agencies, staffing firms and talent acquisition teams" },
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
  { name: "Recruit AI", path: "/products/recruit-ai" },
]);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(RECRUIT_AI_FAQS)) }} />
      <ClientPage />
    </>
  );
}
