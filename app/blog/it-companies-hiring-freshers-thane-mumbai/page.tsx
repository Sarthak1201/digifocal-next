import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import { buildArticleSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "IT Companies Hiring Freshers in Thane & Mumbai (2026)" },
  description:
    "A complete 2026 guide to IT companies, MNCs, and startups in Thane, Navi Mumbai, and Mumbai actively hiring tech freshers — Wagle Estate, Airoli Mindspace, Powai, and more.",
  keywords: [
    "IT companies in Thane hiring freshers",
    "tech jobs Mumbai 2026",
    "fresher IT jobs Navi Mumbai",
    "Wagle Estate software jobs",
    "Airoli Mindspace hiring",
  ],
  alternates: { canonical: "/blog/it-companies-hiring-freshers-thane-mumbai" },
  openGraph: {
    title: "IT Companies in Thane & Mumbai Hiring Freshers in 2026 — Full List",
    description:
      "Where freshers are getting hired across Thane, Navi Mumbai, and Mumbai in 2026, plus the skills each hub values.",
    url: "/blog/it-companies-hiring-freshers-thane-mumbai",
    type: "article",
    images: ["https://images.unsplash.com/photo-1577415124269-fc1140a69e91?auto=format&fit=crop&q=80&w=800"],
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Companies in Thane & Mumbai Hiring Freshers in 2026 — Full List",
    description:
      "Where freshers are getting hired across Thane, Navi Mumbai, and Mumbai in 2026.",
    images: ["https://images.unsplash.com/photo-1577415124269-fc1140a69e91?auto=format&fit=crop&q=80&w=800"],
  },
};

const articleSchema = buildArticleSchema({
  title: "IT Companies in Thane and Mumbai Hiring Freshers in 2026 — Full List",
  description:
    "A complete 2026 guide to IT companies, MNCs, and startups in Thane, Navi Mumbai, and Mumbai actively hiring tech freshers — Wagle Estate, Airoli Mindspace, Powai, and more.",
  path: "/blog/it-companies-hiring-freshers-thane-mumbai",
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