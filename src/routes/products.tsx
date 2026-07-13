// routes/products.tsx
import { createFileRoute, useNavigate, Outlet } from "@tanstack/react-router";
import { z } from "zod";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/ProductCard";
import { Input } from "@/components/ui/input";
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
  const [q, setQ] = useState("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return products.filter((p) => {
      if (category && p.category !== category) return false;
      if (maxPrice !== "" && p.price > Number(maxPrice)) return false;
      if (!query) return true;
      return (
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        (p.material ?? "").toLowerCase().includes(query) ||
        p.unit.toLowerCase().includes(query)
      );
    });
  }, [category, q, maxPrice]);

  const setCat = (c?: CategoryKey) => navigate({ search: c ? { category: c } : {} });

  return (
    <SiteLayout>
      {/* The Outlet renders the child route (product detail) */}
      <Outlet />
      
      {/* Product list content - only visible when not on a detail page */}
      <section className="gradient-primary py-16 text-primary-foreground">
        <div className="container-page">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent">Our Products</div>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            {filtered.length} products, one reliable supplier.
          </h1>
          <p className="mt-4 max-w-2xl text-primary-foreground/80">
            Search by product, category or price. Bulk delivery across Chennai and Tamil Nadu.
          </p>
        </div>
      </section>

      <section className="container-page py-10">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by product, category or material..."
              className="pl-9"
            />
            {q && (
              <button
                onClick={() => setQ("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-primary"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <Input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value === "" ? "" : Number(e.target.value))}
            placeholder="Max price (₹)"
            className="sm:w-48"
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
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
          {category && (
            <SectionHeading
              title={categories.find((c) => c.key === category)?.name ?? "Products"}
              subtitle={categories.find((c) => c.key === category)?.blurb}
            />
          )}
          {filtered.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-dashed border-border p-12 text-center">
              <p className="text-muted-foreground">No products match your search.</p>
              <button
                onClick={() => {
                  setQ("");
                  setMaxPrice("");
                  setCat(undefined);
                }}
                className="mt-3 text-sm font-semibold text-accent hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}