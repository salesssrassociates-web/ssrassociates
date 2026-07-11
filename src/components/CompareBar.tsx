import { Link } from "@tanstack/react-router";
import { X, GitCompareArrows } from "lucide-react";
import { useCompare } from "@/context/CompareContext";
import { getProduct } from "@/data/products";
import { Button } from "@/components/ui/button";

export function CompareBar() {
  const { slugs, remove, clear } = useCompare();
  if (slugs.length === 0) return null;
  const items = slugs.map((s) => getProduct(s)).filter(Boolean) as NonNullable<ReturnType<typeof getProduct>>[];

  return (
    <div className="fixed bottom-5 left-1/2 z-40 w-[min(680px,calc(100vw-140px))] -translate-x-1/2 rounded-2xl border border-border bg-card/95 p-3 shadow-2xl backdrop-blur">
      <div className="flex items-center gap-3">
        <GitCompareArrows className="h-5 w-5 shrink-0 text-accent" />
        <div className="flex flex-1 flex-wrap gap-2">
          {items.map((p) => (
            <span key={p.slug} className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
              {p.name}
              <button onClick={() => remove(p.slug)} aria-label={`Remove ${p.name}`} className="hover:text-accent">
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
        <Button asChild size="sm" disabled={items.length < 2} className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Link to="/compare">Compare</Link>
        </Button>
        <button onClick={clear} className="text-xs text-muted-foreground hover:text-primary">
          Clear
        </button>
      </div>
    </div>
  );
}
