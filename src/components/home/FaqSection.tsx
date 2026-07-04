"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnimatedText } from "@/components/animations/AnimatedSection";
import { HOME_FAQS } from "@/lib/schema";

// Visible counterpart of the FAQPage JSON-LD rendered in app/page.tsx —
// Google requires the marked-up Q&A content to be visible on the page.
export function FaqSection() {
  return (
    <section className="py-20 bg-background border-t border-border">
      <div className="container mx-auto px-4 max-w-3xl">
        <AnimatedText className="text-center mb-10">
          <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium mb-3">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Frequently Asked Questions
          </h2>
        </AnimatedText>

        <Accordion type="single" collapsible className="w-full">
          {HOME_FAQS.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger className="text-left text-base md:text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
