"use client";

import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Check, ChevronDown, ShieldCheck, Sparkles } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import type { ProductFaq } from "@/data/productFaqs";

export interface ProductFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface ProductStep {
  label: string;
  title: string;
  description: string;
}

export interface ProductScreen {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  description: string;
}

interface ProductLandingPageProps {
  theme: "clinic" | "recruit";
  productName: string;
  eyebrow: string;
  headline: string;
  accentHeadline: string;
  description: string;
  heroImage: string;
  heroAlt: string;
  proofPoints: string[];
  sectionTitle: string;
  sectionDescription: string;
  features: ProductFeature[];
  workflowTitle: string;
  workflowDescription: string;
  steps: ProductStep[];
  screens: ProductScreen[];
  answerTitle: string;
  answerDescription: string;
  idealFor: string[];
  outcomes: string[];
  faqs: ProductFaq[];
  ctaTitle: string;
  ctaDescription: string;
}

export function ProductLandingPage({
  theme,
  productName,
  eyebrow,
  headline,
  accentHeadline,
  description,
  heroImage,
  heroAlt,
  proofPoints,
  sectionTitle,
  sectionDescription,
  features,
  workflowTitle,
  workflowDescription,
  steps,
  screens,
  answerTitle,
  answerDescription,
  idealFor,
  outcomes,
  faqs,
  ctaTitle,
  ctaDescription,
}: ProductLandingPageProps) {
  const themeStyles =
    theme === "clinic"
      ? {
          badge: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
          icon: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
          glow: "bg-emerald-500/10",
        }
      : {
          badge: "border-amber-300/20 bg-amber-300/10 text-amber-200",
          icon: "border-amber-300/20 bg-amber-300/10 text-amber-200",
          glow: "bg-primary/15",
        };

  return (
    <Layout>
      <section className="relative isolate overflow-hidden bg-background py-16 sm:py-20 lg:py-28">
        <div className="absolute inset-0 -z-20 bg-grid-pattern opacity-[0.12]" />
        <div className="absolute inset-x-0 top-0 -z-10 h-[36rem] bg-gradient-to-b from-[#624d3b]/25 via-background/40 to-background" />
        <div className={"absolute -right-40 top-20 -z-10 h-[34rem] w-[34rem] rounded-full blur-3xl " + themeStyles.glow} />

        <div className="enterprise-container grid min-w-0 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          <div className="min-w-0 animate-fade-up">
            <Link
              href="/"
              className="mb-7 flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              Products <span className="text-border">/</span> {productName}
            </Link>

            <div className={"mb-7 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] " + themeStyles.badge}>
              <Sparkles className="h-3.5 w-3.5" />
              {eyebrow}
            </div>

            <h1 className="max-w-3xl break-words text-balance text-4xl leading-[1.04] sm:text-5xl md:text-6xl lg:text-7xl lg:leading-[1.02]">
              {headline}{" "}
              <span className="text-primary">{accentHeadline}</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {description}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="xl" variant="enterprise">
                <Link href={`/contact?product=${encodeURIComponent(productName)}`}>
                  Book a product walkthrough <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="xl" variant="enterprise-outline">
                <a href="#workflow">See how it works</a>
              </Button>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-foreground/75">
              {proofPoints.map((point) => (
                <span key={point} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  {point}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full min-w-0 max-w-[44rem] animate-fade-in">
            <div className="absolute inset-10 -z-10 rounded-full bg-primary/10 blur-3xl" />
            <Image
              src={heroImage}
              alt={heroAlt}
              width={1536}
              height={1024}
              priority
              className="block h-auto w-full max-w-full object-contain drop-shadow-[0_35px_45px_rgba(0,0,0,0.5)]"
              sizes="(max-width: 640px) calc(100vw - 3rem), (max-width: 1024px) calc(100vw - 3rem), 58vw"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/60">
        <div className="enterprise-container grid gap-px md:grid-cols-3">
          {proofPoints.map((point, index) => (
            <div key={point} className="border-border py-7 md:border-r md:px-8 md:first:border-l">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                0{index + 1}
              </span>
              <p className="mt-2 font-medium text-foreground">{point}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="product-answer" className="section-padding bg-background">
        <div className="enterprise-container grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Product overview</p>
            <h2 id="product-answer" className="mt-5 max-w-3xl text-balance text-foreground">
              {answerTitle}
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              {answerDescription}
            </p>
            <p className="mt-6 text-sm text-muted-foreground">
              Reviewed by the Digifocal product team · <time dateTime="2026-08-27">27 August 2026</time>
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <article className="border border-border bg-card p-6">
              <h3 className="text-lg text-foreground">Best suited for</h3>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {idealFor.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="border border-border bg-card p-6">
              <h3 className="text-lg text-foreground">What it improves</h3>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {outcomes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-border bg-background">
        <div className="enterprise-container">
          <div className="max-w-3xl">
            <div className="enterprise-divider mb-7" />
            <h2 className="text-balance text-foreground">{sectionTitle}</h2>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{sectionDescription}</p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="enterprise-card group relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className={"mb-6 inline-flex h-11 w-11 items-center justify-center rounded-sm border " + themeStyles.icon}>
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl text-foreground">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="section-padding scroll-mt-20 bg-[#624d3b] text-white">
        <div className="enterprise-container">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">A clearer operating rhythm</p>
              <h2 className="mt-5 max-w-lg text-balance text-white">{workflowTitle}</h2>
              <p className="mt-5 max-w-xl text-lg text-white/70">{workflowDescription}</p>
            </div>

            <div className={"grid gap-4 " + (steps.length === 4 ? "sm:grid-cols-2" : "md:grid-cols-3")}>
              {steps.map((step, index) => (
                <article key={step.title} className="border border-white/15 bg-black/15 p-6 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">{step.label}</span>
                    <span className="text-sm text-white/35">0{index + 1}</span>
                  </div>
                  <h3 className="mt-9 text-xl text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding overflow-hidden bg-[#0b0b0b]">
        <div className="enterprise-container">
          <div className="max-w-3xl">
            <div className="enterprise-divider mb-7" />
            <h2 className="text-foreground">See the system at work</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Purpose-built screens that turn a complex workflow into a calm, focused experience.
            </p>
          </div>

          <div className="mt-14 space-y-8 lg:space-y-12">
            {screens.map((screen, index) => (
              <article
                key={screen.title}
                className="grid min-w-0 overflow-hidden border border-border bg-card lg:grid-cols-[1.15fr_0.85fr]"
              >
                <div className={(index % 2 === 1 ? "lg:order-2 " : "") + "min-w-0 overflow-hidden bg-black/20"}>
                  <Image
                    src={screen.image}
                    alt={screen.alt}
                    width={1920}
                    height={920}
                    className="block h-auto w-full max-w-full object-contain object-top lg:h-full lg:min-h-[280px] lg:object-cover"
                    sizes="(max-width: 640px) calc(100vw - 3rem), (max-width: 1024px) calc(100vw - 3rem), 58vw"
                  />
                </div>
                <div className="min-w-0 p-6 sm:p-8 md:p-12 lg:flex lg:flex-col lg:justify-center lg:p-14">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{screen.eyebrow}</span>
                  <h3 className="mt-5 text-2xl text-foreground md:text-3xl">{screen.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{screen.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="product-faq" className="section-padding border-t border-border bg-card/40">
        <div className="enterprise-container grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Questions, answered</p>
            <h2 id="product-faq" className="mt-5 text-balance text-foreground">
              Frequently asked questions about {productName}
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Clear answers for teams evaluating the product, its workflow and how it fits their operations.
            </p>

          </div>

          <div className="divide-y divide-border border-y border-border">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group py-1" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-medium text-foreground marker:content-none">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <p className="max-w-3xl pb-6 pr-10 leading-relaxed text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.08]" />
        <div className="enterprise-container relative">
          <div className="border border-primary/25 bg-gradient-to-br from-card to-[#624d3b]/20 px-7 py-12 text-center md:px-14 md:py-16">
            <ShieldCheck className="mx-auto h-9 w-9 text-primary" />
            <h2 className="mx-auto mt-6 max-w-3xl text-balance text-foreground">{ctaTitle}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{ctaDescription}</p>
            <Button asChild size="xl" variant="enterprise" className="mt-8">
              <Link href={`/contact?product=${encodeURIComponent(productName)}`}>
                Talk to our team <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
