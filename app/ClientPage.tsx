"use client";
import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustSection } from "@/components/home/TrustSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { StatsSection } from "@/components/home/StatsSection";
import { CTASection } from "@/components/home/CTASection";
import { FaqSection } from "@/components/home/FaqSection";
import { TestimonialsSection } from "@/components/home/Testimonials";

// SEO note: all metadata and JSON-LD for the homepage is rendered
// server-side in app/page.tsx and app/layout.tsx. Do not add client-side
// Helmet/meta tags here — crawlers may never execute them.
const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <IndustriesSection />
      <StatsSection />
      <TestimonialsSection />
      <TrustSection />
      <FaqSection />
      {/* <CTASection /> */}
    </Layout>
  );
};

export default Index;
