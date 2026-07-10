import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { EnquiryForm } from "@/components/EnquiryForm";
import { site, telLink, whatsappLink } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — SSR Associates | Chennai Construction Material Supplier" },
      { name: "description", content: `Contact SSR Associates in Aminjikarai, Chennai. Call ${site.phones[0]} or email ${site.email} for pricing and delivery.` },
      { property: "og:title", content: "Contact SSR Associates" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <section className="gradient-primary py-16 text-primary-foreground">
        <div className="container-page">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent">Contact</div>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Let's talk about your project.
          </h1>
          <p className="mt-4 max-w-2xl text-primary-foreground/80">
            Reach us any way you like — call, WhatsApp, email or drop by the yard.
          </p>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {[
              {
                icon: MapPin,
                title: "Visit our office",
                lines: [site.address],
              },
              {
                icon: Phone,
                title: "Call us",
                lines: site.phones.map((p) => `+91 ${p}`),
                href: telLink(site.phones[0]),
              },
              {
                icon: Mail,
                title: "Email us",
                lines: [site.email],
                href: `mailto:${site.email}`,
              },
              {
                icon: Clock,
                title: "Business hours",
                lines: ["Monday – Saturday", "8:00 AM – 8:00 PM"],
              },
            ].map((c) => (
              <div key={c.title} className="glass-card flex gap-4 rounded-2xl p-5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
                  <c.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-bold text-primary">{c.title}</div>
                  {c.lines.map((l) => (
                    <div key={l} className="text-sm text-muted-foreground break-words">
                      {c.href ? <a href={c.href} className="hover:text-accent">{l}</a> : l}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl px-6 py-4 font-semibold text-white shadow transition hover:opacity-90"
              style={{ backgroundColor: "oklch(0.68 0.18 145)" }}
            >
              Chat on WhatsApp
            </a>
          </div>

          <div>
            <EnquiryForm />
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-border">
          <iframe
            title="SSR Associates location"
            src="https://www.google.com/maps?q=Aminjikarai,+Chennai&output=embed"
            className="h-[380px] w-full"
            loading="lazy"
          />
        </div>
      </section>
    </SiteLayout>
  );
}
