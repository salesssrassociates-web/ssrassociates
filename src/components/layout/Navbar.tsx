import { Link } from "@tanstack/react-router";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { site, telLink } from "@/data/site";
// Import your logo image
import logo from "@/assets/ssr-brand.jpg"; // or whatever you name the file

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 min-w-0">
          {/* Replace the "S" div with an image */}
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg">
            <img 
              src={logo} 
              alt="SSR Associates" 
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="truncate font-display text-base font-bold text-primary">
              {site.name}
            </div>
            <div className="hidden text-[10px] uppercase tracking-widest text-muted-foreground sm:block">
              Since {site.established}
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-accent" }}
              inactiveProps={{ className: "text-foreground/75 hover:text-primary" }}
              className="px-3 py-2 text-sm font-medium transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            href={telLink(site.phones[0])}
            className="hidden xl:flex items-center gap-2 text-sm font-semibold text-primary"
          >
            <Phone className="h-4 w-4 text-accent" />
            +91 {site.phones[0]}
          </a>
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-sm">
            <Link to="/quote">Get Quote</Link>
          </Button>
        </div>

        <button
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-primary"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container-page py-4 flex flex-col gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: n.to === "/" }}
                activeProps={{ className: "text-accent" }}
                inactiveProps={{ className: "text-foreground/80" }}
                className="rounded-md px-3 py-2.5 text-base font-medium hover:bg-secondary"
              >
                {n.label}
              </Link>
            ))}
            <Button asChild className="mt-2 bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/quote" onClick={() => setOpen(false)}>
                Get Quote
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}