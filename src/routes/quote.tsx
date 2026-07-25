import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CheckCircle2, Clock, Phone } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { EnquiryForm } from "@/components/EnquiryForm";
import { getProduct } from "@/data/products";
import { site, telLink } from "@/data/site";

const searchSchema = z.object({ product: z.string().optional() });

export const Route = createFileRoute("/quote")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Get a Quote — SSR Associates | Instant Pricing" },
      { name: "description", content: "Request a quote for construction sand, aggregates, red soil or excavation service. Same-day response from SSR Associates, Chennai." },
      { property: "og:title", content: "Get a Quote — SSR Associates" },
      { property: "og:url", content: "/quote" },
    ],
    links: [{ rel: "canonical", href: "/quote" }],
  }),
  component: QuotePage,
});

function QuotePage() {
  const { product: slug } = Route.useSearch();
  const product = slug ? getProduct(slug) : undefined;

  return (
    <SiteLayout>
      <section className="gradient-primary py-16 text-primary-foreground">
        <div className="container-page">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent">Get a Quote</div>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Same-day pricing, no obligation.
          </h1>
          <p className="mt-4 max-w-2xl text-primary-foreground/80">
            Fill the form or call our team directly — we'll confirm availability, pricing and
            delivery window within the day.
          </p>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            {product && (
              <div className="mb-6 flex items-center gap-4 rounded-2xl border border-border bg-secondary/40 p-4">
                <img src={product.image} alt={product.name} loading="lazy" className="h-16 w-16 rounded-xl object-cover" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold uppercase tracking-widest text-accent">
                    Enquiring for
                  </div>
                  <div className="truncate font-display font-bold text-primary">{product.name}</div>
                  <div className="text-sm text-muted-foreground">
                    ₹{product.price}/{product.unit} · MOQ {product.moq}
                  </div>
                </div>
              </div>
            )}
            <EnquiryForm defaultProduct={product?.name} successRedirect="/thank-you" />
          </div>

          <aside className="space-y-4">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display text-lg font-bold text-primary">Prefer to call?</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Our sales team responds fastest by phone.
              </p>
              <div className="mt-4 space-y-2">
                {site.phones.map((p) => (
                  <a
                    key={p}
                    href={telLink(p)}
                    className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 font-semibold text-primary transition hover:border-accent"
                  >
                    <Phone className="h-4 w-4 text-accent" />
                    +91 {p}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-bold text-primary">What happens next?</h3>
              <ul className="mt-4 space-y-3 text-sm text-foreground/80">
                {[
                  "We review your requirement and check availability.",
                  "You receive a confirmed quote via WhatsApp / email.",
                  "Delivery is scheduled per your site timeline.",
                ].map((s, i) => (
                  <li key={i} className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-4 w-4 text-accent" />
                Average response: under 30 minutes on business hours.
              </div>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
