import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildArticleSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "How to Get a 40% Hike When Switching IT Jobs in India" },
  description:
    "Actionable strategies and real salary numbers to negotiate a 40% or higher CTC hike when switching IT jobs in India in 2026.",
  keywords: [
    "40% hike switching IT jobs",
    "IT salary hike India 2026",
    "software engineer salary negotiation",
    "job switch CTC increase",
    "Indian tech salary trends",
  ],
  alternates: { canonical: "/blog/how-to-get-40-percent-hike-switching-it-jobs" },
  openGraph: {
    title: "How to Get a 40% Hike When Switching IT Jobs in India — Real Numbers",
    description:
      "Real numbers and negotiation strategies to secure a 40%+ CTC hike when switching IT jobs in India in 2026.",
    url: "/blog/how-to-get-40-percent-hike-switching-it-jobs",
    type: "article",
    images: ["https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800"],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Get a 40% Hike When Switching IT Jobs in India — Real Numbers",
    description:
      "Real numbers and negotiation strategies to secure a 40%+ CTC hike in 2026.",
    images: ["https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800"],
  },
};

const articleSchema = buildArticleSchema({
  title: "How to Get a 40% Hike When Switching IT Jobs in India — Real Numbers",
  description:
    "Actionable strategies and real salary numbers to negotiate a 40% or higher CTC hike when switching IT jobs in India in 2026.",
  path: "/blog/how-to-get-40-percent-hike-switching-it-jobs",
  datePublished: "2026-05-18",
  dateModified: "2026-05-22",
});

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <ClientPage />
    </>
  );
}