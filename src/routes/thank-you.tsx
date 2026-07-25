import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thank you — SSR Associates" },
      { name: "description", content: "Thanks for requesting a quote — our team will contact you shortly." },
      { property: "og:title", content: "Thank you — SSR Associates" },
      { property: "og:url", content: "/thank-you" },
    ],
    links: [{ rel: "canonical", href: "/thank-you" }],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
  return (
    <SiteLayout>
      <section className="container-page py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center justify-center rounded-full bg-accent/10 p-4">
            <CheckCircle2 className="h-10 w-10 text-accent" />
          </div>
          <h1 className="mt-6 font-display text-3xl font-bold">Thanks — we received your request</h1>
          <p className="mt-3 text-muted-foreground">
            Our sales team will review your details and contact you shortly with pricing and availability.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a href="/" className="rounded-full border border-border px-5 py-3 font-semibold hover:bg-secondary">
              Back to Home
            </a>
            <a href="/products" className="rounded-full bg-accent px-5 py-3 font-semibold text-accent-foreground hover:bg-accent/90">
              Browse Products
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
