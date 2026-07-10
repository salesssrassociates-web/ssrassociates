import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import type { Product } from "@/data/products";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/data/site";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]">
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className="relative block aspect-4/3 overflow-hidden bg-secondary"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground shadow">
          ₹{product.price.toLocaleString("en-IN")}/{product.unit}
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-1 text-xs">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={
                i < Math.round(product.rating)
                  ? "h-3.5 w-3.5 fill-accent text-accent"
                  : "h-3.5 w-3.5 text-muted-foreground/40"
              }
            />
          ))}
          <span className="ml-1 text-muted-foreground">
            {product.rating.toFixed(1)} · {product.reviews} reviews
          </span>
        </div>
        <h3 className="font-display text-lg font-bold text-primary leading-tight">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Button asChild size="sm" variant="outline" className="border-primary/20 text-primary">
            <Link to="/products/$slug" params={{ slug: product.slug }}>
              View Details
            </Link>
          </Button>
          <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link to="/quote" search={{ product: product.slug }}>
              Get Quote
            </Link>
          </Button>
          <a
            href={whatsappLink(`Hi, I'm interested in ${product.name}. Please share more info.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium text-white transition hover:opacity-90"
            style={{ backgroundColor: "oklch(0.68 0.18 145)" }}
          >
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
