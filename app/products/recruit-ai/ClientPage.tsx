"use client";

import {
  FileCheck2,
  FileText,
  Inbox,
  ListChecks,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { ProductLandingPage } from "@/components/products/ProductLandingPage";
import { RECRUIT_AI_FAQS } from "@/data/productFaqs";

const features = [
  {
    icon: Inbox,
    title: "Bring every CV into view",
    description: "Connect the mailbox where applications already arrive and bring candidate files into the role without manual downloading and sorting.",
  },
  {
    icon: ListChecks,
    title: "Screen against the real brief",
    description: "Turn the job description into a focused role and define the mandatory skills every shortlisted candidate must have.",
  },
  {
    icon: SlidersHorizontal,
    title: "Keep recruiters in control",
    description: "AI accelerates the review, while your team decides what matters, what is mandatory and which candidates move forward.",
  },
  {
    icon: FileCheck2,
    title: "Rank the strongest fit first",
    description: "Surface strongly recommended, recommended and rejected profiles with clear must-have coverage and an easy-to-scan score.",
  },
  {
    icon: FileText,
    title: "Format client-ready CVs",
    description: "Turn inconsistent candidate documents into a clean, consistent profile format that is ready to present to a client.",
  },
  {
    icon: ShieldCheck,
    title: "Choose where it runs",
    description: "Use Recruit AI on your own computer or host it in your cloud, keeping the deployment aligned with your data requirements.",
  },
];

const steps = [
  { label: "Fetch", title: "Collect every application", description: "Bring CVs from the mailbox your recruiters already use into the right open role." },
  { label: "Screen", title: "Apply your must-haves", description: "Read the job description, choose mandatory skills and rank candidates against the brief." },
  { label: "Format", title: "Send a polished shortlist", description: "Standardise the winning CVs into a consistent, client-ready format." },
];

const screens = [
  {
    image: "/products/recruit-jobs.jpg",
    alt: "Recruit AI jobs module fetching CVs from a connected mailbox",
    eyebrow: "One role, every candidate",
    title: "Start where applications already arrive",
    description: "Open a role, fetch the CVs and let Recruit AI organise the candidate flow without forcing recruiters into a new sourcing habit.",
  },
  {
    image: "/products/recruit-screening-brief.jpg",
    alt: "Recruit AI screener defining mandatory skills from a job description",
    eyebrow: "Human-guided screening",
    title: "Tell the AI what genuinely matters",
    description: "Recruit AI reads relevant skills from the role, while the recruiter selects the non-negotiable requirements that should govern the shortlist.",
  },
  {
    image: "/products/recruit-results.jpg",
    alt: "Recruit AI smart-scoring results ranking candidates",
    eyebrow: "A shortlist in minutes",
    title: "The strongest candidates rise to the top",
    description: "Review ranked candidates, must-have coverage and recommendation bands in one clear screen—then focus human time where it adds the most value.",
  },
];

export default function RecruitAIPage() {
  return (
    <ProductLandingPage
      theme="recruit"
      productName="Recruit AI"
      eyebrow="Fetch. Screen. Format."
      headline="From inbox overload to a"
      accentHeadline="client-ready shortlist."
      description="Recruit AI finds every CV, screens against your must-have skills, ranks the best-fit candidates and formats the final profiles—without removing recruiter judgment."
      heroImage="/products/recruit-ai-hero.png"
      heroAlt="Digifocal Recruit AI displayed on a premium laptop and tablet"
      proofPoints={["Works with the inbox you already use", "Human-defined mandatory skills", "Flexible private deployment"]}
      sectionTitle="Move faster without lowering the screening bar"
      sectionDescription="Recruit AI handles the repetitive CV work so recruiters can spend more time evaluating people, speaking with candidates and advising clients."
      features={features}
      workflowTitle="From any inbox to a shortlist you can send"
      workflowDescription="A focused three-step workflow removes the manual drag between receiving applications and presenting the right candidates."
      steps={steps}
      screens={screens}
      answerTitle="What is Digifocal Recruit AI?"
      answerDescription="Digifocal Recruit AI is AI recruitment software that collects CVs from a connected mailbox, screens candidates against recruiter-defined mandatory skills, ranks the strongest matches and formats selected profiles for client presentation. Recruiters keep control of the brief and the final decision."
      idealFor={["Recruitment agencies and staffing teams", "In-house talent acquisition teams", "High-volume, role-based CV screening"]}
      outcomes={["Less manual CV sorting", "More consistent first-pass screening", "Faster client-ready shortlists"]}
      faqs={RECRUIT_AI_FAQS}
      ctaTitle="Your next shortlist should not take all day."
      ctaDescription="Bring a real role to the walkthrough and see how Recruit AI can fetch, screen and format the candidate flow around your process."
    />
  );
}
