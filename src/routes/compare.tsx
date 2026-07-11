// routes/compare.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { X, ShoppingCart, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { useCompare } from "@/context/CompareContext";
import { getProduct } from "@/data/products";

export const Route = createFileRoute("/compare")({
  head: () => ({
    meta: [
      { title: "Compare Products — SSR Associates" },
      { name: "description", content: "Compare construction materials side by side — price, material, color and usage." },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: "/compare" }],
  }),
  component: ComparePage,
});

function ComparePage() {
  const { slugs, remove, clear, maxItems } = useCompare();
  const items = slugs.map((s) => getProduct(s)).filter(Boolean) as NonNullable<ReturnType<typeof getProduct>>[];

  return (
    <SiteLayout>
      <section className="container-page py-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-bold text-primary sm:text-4xl">Compare Products</h1>
            <p className="mt-2 text-muted-foreground">
              Select {maxItems} products from the catalog to compare side by side.
              {items.length > 0 && (
                <span className="ml-2 text-accent">
                  {items.length} of {maxItems} selected
                </span>
              )}
            </p>
          </div>
          <div className="flex gap-2">
            {items.length > 0 && (
              <Button variant="outline" onClick={clear}>
                Clear all
              </Button>
            )}
            <Button asChild variant="outline">
              <Link to="/products">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Browse products
              </Link>
            </Button>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-border p-12 text-center">
            <div className="mx-auto max-w-md">
              <div className="mb-6 rounded-full bg-secondary p-4 w-16 h-16 flex items-center justify-center mx-auto">
                <ShoppingCart className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-primary">No products selected</h3>
              <p className="mt-2 text-muted-foreground">
                Browse our product catalog and add up to {maxItems} products to compare their features, prices, and specifications.
              </p>
              <Button asChild className="mt-6">
                <Link to="/products">
                  Browse products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full min-w-[720px] text-sm">
                <thead>
                  <tr>
                    <th className="p-4 text-left w-48 bg-secondary/40"></th>
                    {items.map((p) => (
                      <th key={p.slug} className="min-w-[220px] p-4 text-left align-top">
                        <div className="relative">
                          <button
                            onClick={() => remove(p.slug)}
                            className="absolute -top-1 -right-1 rounded-full bg-destructive p-1.5 text-destructive-foreground hover:bg-destructive/90 transition-colors"
                            aria-label={`Remove ${p.name}`}
                          >
                            <X className="h-3 w-3" />
                          </button>
                          <Link to="/products/$slug" params={{ slug: p.slug }}>
                            <div className="overflow-hidden rounded-lg bg-secondary">
                              <img
                                src={p.image}
                                alt={p.name}
                                className="h-32 w-full object-cover transition-transform hover:scale-105"
                                loading="lazy"
                                onError={(e) => (e.currentTarget.src = "/images/placeholder.jpg")}
                              />
                            </div>
                            <div className="mt-2 font-display text-base font-bold text-primary hover:text-accent transition-colors line-clamp-2">
                              {p.name}
                            </div>
                          </Link>
                          <div className="mt-1 text-sm text-muted-foreground">
                            {p.category.replace(/-/g, " ")}
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <Row label="Price" values={items.map((p) => `₹${p.price.toLocaleString("en-IN")} / ${p.unit}`)} />
                  <Row label="Minimum Order" values={items.map((p) => p.moq)} />
                  <Row label="Material" values={items.map((p) => p.material ?? "—")} />
                  <Row label="Color" values={items.map((p) => p.color ?? "—")} />
                  <Row label="Category" values={items.map((p) => p.category.replace(/-/g, " "))} />
                  <Row label="Rating" values={items.map((p) => `${p.rating.toFixed(1)} ★ (${p.reviews} reviews)`)} />
                  <Row label="Availability" values={items.map((p) => p.availability)} />
                  
                  {/* Additional specs */}
                  {items[0] && Object.keys(items[0].specs).map((specKey) => {
                    // Only show specs that exist in all products or at least one
                    const hasSpec = items.some((p) => p.specs[specKey]);
                    if (!hasSpec) return null;
                    return (
                      <Row 
                        key={specKey} 
                        label={specKey} 
                        values={items.map((p) => p.specs[specKey] || "—")} 
                      />
                    );
                  })}

                  <tr>
                    <td className="p-4 font-semibold text-primary bg-secondary/40">Action</td>
                    {items.map((p) => (
                      <td key={p.slug} className="p-4">
                        <div className="flex flex-col gap-2">
                          <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90 w-full">
                            <Link to="/quote" search={{ product: p.slug }}>Get Quote</Link>
                          </Button>
                          <Button asChild size="sm" variant="outline" className="w-full">
                            <Link to="/products/$slug" params={{ slug: p.slug }}>View Details</Link>
                          </Button>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Add more products prompt */}
            {items.length < maxItems && (
              <div className="mt-6 rounded-xl border border-dashed border-border p-6 text-center">
                <p className="text-muted-foreground">
                  Add {maxItems - items.length} more product{maxItems - items.length > 1 ? 's' : ''} to compare
                </p>
                <Button asChild variant="outline" className="mt-3">
                  <Link to="/products">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Browse more products
                  </Link>
                </Button>
              </div>
            )}

            {/* Compare summary */}
            <div className="mt-8 rounded-2xl bg-secondary/30 p-6">
              <h3 className="font-semibold text-primary">Comparison Summary</h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((p) => (
                  <div key={p.slug} className="rounded-lg bg-card p-4 border border-border">
                    <div className="font-medium text-primary">{p.name}</div>
                    <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                      <div>Price: ₹{p.price.toLocaleString("en-IN")}/{p.unit}</div>
                      <div>MOQ: {p.moq}</div>
                      <div>Rating: {p.rating.toFixed(1)} ★</div>
                    </div>
                    <Button asChild size="sm" variant="outline" className="mt-3 w-full">
                      <Link to="/quote" search={{ product: p.slug }}>Get Quote</Link>
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </section>
    </SiteLayout>
  );
}

function Row({ label, values }: { label: string; values: string[] }) {
  return (
    <tr>
      <td className="p-4 font-semibold text-primary bg-secondary/40">{label}</td>
      {values.map((v, i) => (
        <td key={i} className="p-4 text-foreground/85 border-t border-border">
          {v}
        </td>
      ))}
    </tr>
  );
}