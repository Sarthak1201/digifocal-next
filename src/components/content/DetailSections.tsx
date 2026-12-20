import Link from "next/link";
import type { PageContent } from "@/data/pageContent";

// Long-form, server-renderable content block shared by the service and
// industry pages. Plain markup only (no hooks, no animation) so the text is in
// the initial HTML for search engines and AI crawlers. FAQ answers use
// <details>, which works without JavaScript.
export function DetailSections({ content }: { content: PageContent }) {
  return (
    <>
      <section className="section-padding bg-background border-t border-border">
        <div className="enterprise-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-5">
              <h2 className="text-foreground">{content.overviewHeading}</h2>
              {content.overview.map((p, i) => (
                <p key={i} className="text-muted-foreground leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <aside className="enterprise-card h-fit">
              <h3 className="text-lg font-medium text-foreground mb-4">Who this is for</h3>
              <ul className="space-y-3">
                {content.audience.map((a) => (
                  <li key={a} className="text-sm text-muted-foreground flex gap-2">
                    <span aria-hidden="true" className="text-primary">•</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="enterprise-container">
          <h2 className="text-foreground mb-8">{content.deliverHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {content.deliver.map((d) => (
              <div key={d.title} className="enterprise-card">
                <h3 className="text-lg font-medium text-foreground mb-2">{d.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="enterprise-container">
          <h2 className="text-foreground mb-8">How we work</h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.process.map((s, i) => (
              <li key={s.title} className="enterprise-card">
                <span className="text-primary text-sm font-semibold">Step {i + 1}</span>
                <h3 className="text-lg font-medium text-foreground mt-1 mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="enterprise-container max-w-4xl">
          <h2 className="text-foreground mb-8">Frequently asked questions</h2>
          <div className="space-y-3">
            {content.faqs.map((f) => (
              <details key={f.question} className="enterprise-card group">
                <summary className="cursor-pointer list-none font-medium text-foreground flex justify-between gap-4">
                  <h3 className="text-base font-medium">{f.question}</h3>
                  <span aria-hidden="true" className="text-primary group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-muted-foreground text-sm leading-relaxed mt-3">{f.answer}</p>
              </details>
            ))}
          </div>

          {content.related.length > 0 && (
            <div className="mt-12">
              <h2 className="text-foreground text-2xl mb-4">Related</h2>
              <ul className="flex flex-wrap gap-3">
                {content.related.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      className="inline-block border border-border px-4 py-2 text-sm text-foreground hover:border-primary hover:text-primary transition-colors"
                    >
                      {r.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
