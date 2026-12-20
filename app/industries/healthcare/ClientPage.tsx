"use client";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { DetailSections } from "@/components/content/DetailSections";
import { INDUSTRY_CONTENT } from "@/data/pageContent";

import { Button } from "@/components/ui/button";

export default function Healthcare() {
  return (
    <Layout>
      <section className="section-padding bg-secondary">
        <div className="enterprise-container">
          <div className="max-w-3xl">
            <Link href="/industries" className="text-sm text-primary hover:underline mb-4 inline-block">← Back to Industries</Link>
            <div className="enterprise-divider mb-8" />
            <div className="w-16 h-16 bg-primary/10 flex items-center justify-center mb-6">
              <Building2 className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-foreground mb-6">Healthcare</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Digital health solutions and compliant systems for modern healthcare providers.
            </p>
          </div>
        </div>
      </section>
      <DetailSections content={INDUSTRY_CONTENT.healthcare} />
      <section className="section-padding bg-primary">
        <div className="enterprise-container text-center">
          <h2 className="text-primary-foreground mb-4">Transform Healthcare Delivery</h2>
          <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90" asChild>
            <Link href="/contact">Get Started <ArrowRight className="w-4 h-4 ml-2" /></Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
