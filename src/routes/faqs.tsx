import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/faqs";

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: "FAQs — SSR Associates | Sand & Aggregate Supplier Chennai" },
      { name: "description", content: "Common questions about delivery, minimum order, pricing, quality standards and credit terms — answered by SSR Associates." },
      { property: "og:title", content: "FAQs — SSR Associates" },
      { property: "og:url", content: "/faqs" },
    ],
    links: [{ rel: "canonical", href: "/faqs" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FAQPage,
});

function FAQPage() {
  return (
    <SiteLayout>
      <section className="gradient-primary py-16 text-primary-foreground">
        <div className="container-page">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent">FAQs</div>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Answers to common questions.
          </h1>
        </div>
      </section>

      <section className="container-page py-16 max-w-3xl">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-2xl border border-border bg-card px-5"
            >
              <AccordionTrigger className="text-left font-display font-semibold text-primary hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 rounded-2xl border border-border bg-secondary/40 p-8 text-center">
          <h2 className="font-display text-xl font-bold text-primary">Still have questions?</h2>
          <p className="mt-2 text-muted-foreground">Our team is available Monday to Saturday, 8 AM – 8 PM.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/contact">Contact Us</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/quote">Request a Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
