import { createFileRoute, useNavigate } from "@tanstack/react-router";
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
  const navigate = useNavigate();

  const handleFormSuccess = () => {
    // Redirect to thank you page
    navigate({ to: "/thank-you" });
  };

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
        {/* Mobile Layout: Form First, then Contact Details */}
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          
          {/* Enquiry Form - Shows first on mobile */}
          <div className="order-1 lg:order-2">
            <EnquiryForm onSuccess={handleFormSuccess} />
          </div>

          {/* Contact Details - Shows after form on mobile */}
          <div className="order-2 lg:order-1 space-y-4">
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
                lines: ["Monday – Sunday", "8:00 AM – 8:00 PM"],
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
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-border">
          <iframe
            title="SSR Associates location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1015.8978719753004!2d80.22338802847244!3d13.069146605567708!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52668e20863491%3A0xc3396a6174af0c84!2sSSR%20ASSOCIATES!5e1!3m2!1sen!2sin!4v1783954530762!5m2!1sen!2sin"
            className="h-[380px] w-full"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>
    </SiteLayout>
  );
}