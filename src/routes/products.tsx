import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/ProductCard";
import { categories, products, type CategoryKey } from "@/data/products";
import { cn } from "@/lib/utils";

const searchSchema = z.object({
  category: z.string().optional(),
});

export const Route = createFileRoute("/products")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Products — Sand, Aggregates & More | SSR Associates" },
      { name: "description", content: "Browse 40+ construction materials — M sand, river sand, blue metal, crushed stone, GSB, red soil and more. Bulk delivery across Chennai." },
      { property: "og:title", content: "Products — SSR Associates" },
      { property: "og:url", content: "/products" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { category } = Route.useSearch();
  const navigate = useNavigate({ from: "/products" });

  const filtered = category ? products.filter((p) => p.category === category) : products;

  const setCat = (c?: CategoryKey) =>
    navigate({ search: c ? { category: c } : {} });

  return (
    <SiteLayout>
      <section className="gradient-primary py-16 text-primary-foreground">
        <div className="container-page">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent">Our Products</div>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            {filtered.length} products, one reliable supplier.
          </h1>
          <p className="mt-4 max-w-2xl text-primary-foreground/80">
            Choose a category below or scroll to browse the full range of construction materials we
            supply across Chennai and Tamil Nadu.
          </p>
        </div>
      </section>

      <section className="container-page py-10">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCat(undefined)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition",
              !category
                ? "bg-primary text-primary-foreground"
                : "border border-border text-foreground/70 hover:bg-secondary",
            )}
          >
            All ({products.length})
          </button>
          {categories.map((c) => {
            const count = products.filter((p) => p.category === c.key).length;
            if (!count) return null;
            return (
              <button
                key={c.key}
                onClick={() => setCat(c.key)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition",
                  category === c.key
                    ? "bg-primary text-primary-foreground"
                    : "border border-border text-foreground/70 hover:bg-secondary",
                )}
              >
                {c.name} ({count})
              </button>
            );
          })}
        </div>

        <div className="mt-10">
          {category ? (
            <SectionHeading
              title={categories.find((c) => c.key === category)?.name ?? "Products"}
              subtitle={categories.find((c) => c.key === category)?.blurb}
            />
          ) : null}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
