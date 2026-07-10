import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { site, telLink } from "@/data/site";
import { categories } from "@/data/products";

export function Footer() {
  return (
    <footer className="mt-24 gradient-primary text-primary-foreground">
      <div className="container-page grid gap-10 py-16 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-accent-foreground font-display font-bold">
              S
            </div>
            <div className="font-display text-lg font-bold">{site.name}</div>
          </div>
          <p className="mt-4 text-sm text-primary-foreground/75 leading-relaxed">
            Chennai's trusted supplier of construction sand, aggregates, red soil and excavation
            services since {site.established}.
          </p>
          <p className="mt-4 text-xs text-primary-foreground/60">GST: {site.gst}</p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-accent">
            Explore
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/about", "About Us"],
              ["/products", "Products"],
              ["/projects", "Projects"],
              ["/gallery", "Gallery"],
              ["/reviews", "Reviews"],
              ["/faqs", "FAQs"],
              ["/contact", "Contact"],
              ["/quote", "Get a Quote"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-primary-foreground/75 hover:text-accent transition">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-accent">
            Categories
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.slice(0, 8).map((c) => (
              <li key={c.key}>
                <Link
                  to="/products"
                  search={{ category: c.key }}
                  className="text-primary-foreground/75 hover:text-accent transition"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-accent">
            Reach Us
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="h-4 w-4 shrink-0 text-accent mt-0.5" />
              <span className="text-primary-foreground/80">{site.address}</span>
            </li>
            {site.phones.map((p) => (
              <li key={p} className="flex gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent mt-0.5" />
                <a href={telLink(p)} className="text-primary-foreground/80 hover:text-accent">
                  +91 {p}
                </a>
              </li>
            ))}
            <li className="flex gap-3">
              <Mail className="h-4 w-4 shrink-0 text-accent mt-0.5" />
              <a
                href={`mailto:${site.email}`}
                className="text-primary-foreground/80 hover:text-accent break-all"
              >
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-5 text-xs text-primary-foreground/60 flex flex-wrap items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>Est. {site.established} · Chennai, Tamil Nadu</span>
        </div>
      </div>
    </footer>
  );
}
