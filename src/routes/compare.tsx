import { createFileRoute, Link } from "@tanstack/react-router";
import { X } from "lucide-react";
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
  const { slugs, remove, clear } = useCompare();
  const items = slugs.map((s) => getProduct(s)).filter(Boolean) as NonNullable<ReturnType<typeof getProduct>>[];

  return (
    <SiteLayout>
      <section className="container-page py-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-bold text-primary sm:text-4xl">Compare Products</h1>
            <p className="mt-2 text-muted-foreground">Select 2–3 products from the catalog to compare side by side.</p>
          </div>
          {items.length > 0 && (
            <Button variant="outline" onClick={clear}>
              Clear all
            </Button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-border p-12 text-center">
            <p className="text-muted-foreground">No products selected yet.</p>
            <Button asChild className="mt-4">
              <Link to="/products">Browse products</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr>
                  <th className="p-4 text-left"></th>
                  {items.map((p) => (
                    <th key={p.slug} className="min-w-[220px] p-4 text-left align-top">
                      <div className="relative">
                        <button
                          onClick={() => remove(p.slug)}
                          className="absolute -top-1 right-0 rounded-full bg-secondary p-1 hover:bg-accent hover:text-accent-foreground"
                          aria-label={`Remove ${p.name}`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                        <Link to="/products/$slug" params={{ slug: p.slug }}>
                          <img
                            src={p.image}
                            alt={p.name}
                            className="h-32 w-full rounded-lg object-cover"
                            loading="lazy"
                            onError={(e) => (e.currentTarget.src = "/placeholder.svg")}
                          />
                          <div className="mt-2 font-display text-base font-bold text-primary hover:text-accent">
                            {p.name}
                          </div>
                        </Link>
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
                <Row label="Rating" values={items.map((p) => `${p.rating.toFixed(1)} ★ (${p.reviews})`)} />
                <Row label="Availability" values={items.map((p) => p.availability)} />
                <tr>
                  <td className="p-4 font-semibold text-primary bg-secondary/40">Action</td>
                  {items.map((p) => (
                    <td key={p.slug} className="p-4">
                      <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                        <Link to="/quote" search={{ product: p.slug }}>Get Quote</Link>
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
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
        <td key={i} className="p-4 text-foreground/85">
          {v}
        </td>
      ))}
    </tr>
  );
}
