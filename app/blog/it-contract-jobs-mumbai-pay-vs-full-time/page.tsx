import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildArticleSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "6-Month IT Contract Jobs in Mumbai: Pay vs Full-Time 2026" },
  description:
    "Deciding between a 6-month IT contract and a full-time role in Mumbai? We break down the real in-hand pay differences, hidden tax costs, and career impacts for 2026.",
  keywords: [
    "6 month IT contract jobs Mumbai",
    "contract vs full time CTC India",
    "IT contractor salary Mumbai",
    "C2H jobs Mumbai",
    "freelance tech jobs Mumbai",
  ],
  alternates: { canonical: "/blog/it-contract-jobs-mumbai-pay-vs-full-time" },
  openGraph: {
    title: "6-Month IT Contract Jobs Mumbai — Pay vs Full-Time CTC 2026",
    description:
      "Real in-hand pay, hidden tax costs, and career trade-offs of 6-month IT contracts vs full-time roles in Mumbai.",
    url: "/blog/it-contract-jobs-mumbai-pay-vs-full-time",
    type: "article",
    images: ["https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=800"],
  },
  twitter: {
    card: "summary_large_image",
    title: "6-Month IT Contract Jobs Mumbai — Pay vs Full-Time CTC 2026",
    description:
      "Real in-hand pay, hidden tax costs, and career trade-offs of contract vs full-time roles in Mumbai.",
    images: ["https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=800"],
  },
};

const articleSchema = buildArticleSchema({
  title: "6-Month IT Contract Jobs Mumbai — What They Actually Pay vs Full-Time CTC",
  description:
    "Deciding between a 6-month IT contract and a full-time role in Mumbai? We break down the real in-hand pay differences, hidden tax costs, and career impacts for 2026.",
  path: "/blog/it-contract-jobs-mumbai-pay-vs-full-time",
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