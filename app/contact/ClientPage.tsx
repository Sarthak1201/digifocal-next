"use client";
import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

// useSearchParams() forces client-side rendering up to the nearest Suspense
// boundary. Keeping it inside this small component lets the rest of the
// contact page (details, form markup) render on the server, so crawlers and
// AI agents see it in the initial HTML.
function ProductAwareFields({ withDefault }: { withDefault: boolean }) {
  const searchParams = useSearchParams();
  const product = withDefault ? (searchParams.get("product") ?? "").slice(0, 80) : "";
  return <ProductFieldsMarkup product={product} />;
}

function ProductFieldsMarkup({ product }: { product: string }) {
  return (
    <>
      <input type="hidden" name="inquirySource" value={product ? `${product} product page` : "Contact page"} />
      <div className="space-y-2">
        <Label htmlFor="subject">Subject *</Label>
        <Input
          id="subject"
          name="inquirySubject"
          required
          placeholder="Project Inquiry"
          defaultValue={product ? `${product} product walkthrough` : ""}
          className="bg-background border-border"
        />
      </div>
    </>
  );
}

export default function Contact() {
  const { toast } = useToast();
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    const form = event.currentTarget;
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => {
      if (typeof value === "string") body.append(key, value);
    });

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (!response.ok) throw new Error("Submission failed");

      form.reset();
      setShowSuccessMessage(true);
      toast({
        title: "Message sent successfully",
        description: "We'll get back to you within 24-48 hours.",
        variant: "default",
      });
    } catch {
      setSubmitError("We couldn't send your message. Please try again or email alliance@digifocal.in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Header / Hero */}
      <section className="section-padding bg-[#624d3b]">
        <div className="enterprise-container">
          <div className="max-w-3xl">
            <h1 className="text-foreground mb-6">Contact Us</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Let's discuss how we can help transform your business.
              Our team is ready to understand your challenges and deliver solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-background">
        <div className="enterprise-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* --- Left Column: Contact Info --- */}
            <div>
              <h2 className="text-2xl font-medium text-foreground mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-1">Email</h3>
                    <a
                      href="mailto:alliance@digifocal.in"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      alliance@digifocal.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-1">Phone</h3>
                    <a
                      href="tel:+919892571003"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      +91-9892571003
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-1">Office</h3>
                    <address className="not-italic text-muted-foreground">
                      Digifocal IT Solutions Pvt. Ltd.
                      <br />
                      233, Swastik Plaza, Pokhran Road 2, Subhash Nagar,
                      <br />
                      Near Voltas, Thane (W), Maharashtra 400601, India
                    </address>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Swastik+Plaza+Pokhran+Road+2+Thane+West+400601"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 text-sm text-primary hover:underline"
                    >
                      Get directions
                    </a>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="mt-12 p-6 bg-background border border-border">
                <h3 className="font-medium text-foreground mb-3">
                  Business Hours
                </h3>
                <p className="text-sm text-muted-foreground">
                  Monday to Saturday: 10:00 AM to 7:00 PM IST
                  <br />
                  2nd and 4th Saturday closed
                </p>
              </div>

              <div className="mt-6 border border-border overflow-hidden">
                <iframe
                  title="Map showing Digifocal IT Solutions office, Swastik Plaza, Thane West"
                  src="https://www.google.com/maps?q=Swastik+Plaza,+Pokhran+Road+2,+Thane+West,+Maharashtra+400601&output=embed"
                  width="100%"
                  height="240"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                />
              </div>
            </div>

            {/* --- Right Column: Contact Form --- */}
            <div className="lg:col-span-2">
              <div className="bg-background border border-border p-8 h-full">
                {showSuccessMessage ? (
                  // --- SUCCESS VIEW ---
                  <div className="flex flex-col items-center justify-center text-center h-full min-h-[400px] animate-in fade-in duration-500">
                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6 border border-green-500/20">
                      <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </div>
                    <h2 className="text-3xl font-medium text-foreground mb-4">
                      Message Received!
                    </h2>
                    <p className="text-muted-foreground max-w-md text-lg mb-8">
                      Thank you for contacting us. We have received your details and will respond to your inquiry shortly.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setShowSuccessMessage(false)}
                      className="mt-4"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  // --- FORM VIEW ---
                  <>
                    <h2 className="text-2xl font-medium text-foreground mb-6">
                      Send Us a Message
                    </h2>

                    <form
                      name="contact"
                      method="POST"
                      data-netlify="true"
                      netlify-honeypot="bot-field"
                      onSubmit={handleSubmit}
                      className="space-y-6"
                    >
                      <input type="hidden" name="form-name" value="contact" />
                      <input type="hidden" name="subject" value="New Digifocal enquiry from %{formName} (%{submissionId})" data-remove-prefix />
                      <p className="hidden" aria-hidden="true">
                        <label>
                          Don&apos;t fill this out if you&apos;re human:
                          <input name="bot-field" tabIndex={-1} autoComplete="off" />
                        </label>
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            name="firstName"
                            required
                            placeholder="John"
                            className="bg-background border-border"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            name="lastName"
                            required
                            placeholder="Doe"
                            className="bg-background border-border"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            required
                            placeholder="john@example.com"
                            className="bg-background border-border"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="+91..."
                            className="bg-background border-border"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company">Company</Label>
                        <Input
                          id="company"
                          name="company"
                          placeholder="Your Company Name"
                          className="bg-background border-border"
                        />
                      </div>

                      <Suspense fallback={<ProductFieldsMarkup product="" />}>
                        <ProductAwareFields withDefault />
                      </Suspense>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          placeholder="How can we help you?"
                          className="bg-background border-border resize-none"
                        />
                      </div>

                      <Button
                        type="submit"
                        variant="enterprise"
                        size="lg"
                        disabled={isSubmitting}
                        className="w-full md:w-auto"
                      >
                        {isSubmitting ? "Sending..." : "Send Message"}
                        <Send className="w-4 h-4 ml-2" />
                      </Button>
                      {submitError && (
                        <p role="alert" className="text-sm text-red-400">
                          {submitError}
                        </p>
                      )}
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
