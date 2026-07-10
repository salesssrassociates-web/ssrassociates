import { createFileRoute } from "@tanstack/react-router";
import { Star, Quote } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { reviews, averageRating } from "@/data/reviews";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Customer Reviews — SSR Associates | Chennai Sand & Aggregate Supplier" },
      { name: "description", content: `Read what customers say about ${"SSR Associates"}. Average rating ${averageRating.toFixed(1)}/5 from builders, contractors and homeowners across Chennai.` },
      { property: "og:title", content: "Customer Reviews — SSR Associates" },
      { property: "og:url", content: "/reviews" },
    ],
    links: [{ rel: "canonical", href: "/reviews" }],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <SiteLayout>
      <section className="gradient-primary py-16 text-primary-foreground">
        <div className="container-page">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent">Reviews</div>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            {averageRating.toFixed(1)}/5 from our customers.
          </h1>
          <div className="mt-4 flex items-center gap-3">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={
                    i < Math.round(averageRating)
                      ? "h-6 w-6 fill-accent text-accent"
                      : "h-6 w-6 text-white/30"
                  }
                />
              ))}
            </div>
            <span className="text-primary-foreground/80">Based on {reviews.length} verified reviews</span>
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <article key={r.name} className="glass-card relative rounded-2xl p-6">
              <Quote className="absolute right-4 top-4 h-8 w-8 text-accent/20" />
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={
                      i < r.rating
                        ? "h-4 w-4 fill-accent text-accent"
                        : "h-4 w-4 text-muted-foreground/40"
                    }
                  />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground/85">"{r.text}"</p>
              <div className="mt-6 border-t border-border pt-4">
                <div className="font-display font-bold text-primary">{r.name}</div>
                <div className="text-xs text-muted-foreground">
                  {r.role} · {r.location} · {r.date}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
