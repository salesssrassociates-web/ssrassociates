import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Calendar } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — SSR Associates | Chennai Construction Material Supply" },
      { description: "Recent projects supplied by SSR Associates — residential towers, highways, apartments, IT parks and landscape projects across Tamil Nadu." },
      { property: "og:title", content: "Projects — SSR Associates" },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <SiteLayout>
      <section className="gradient-primary py-16 text-primary-foreground">
        <div className="container-page">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent">Projects</div>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Materials that built Chennai.
          </h1>
          <p className="mt-4 max-w-2xl text-primary-foreground/80">
            A snapshot of recent projects where SSR Associates supplied the sand, aggregate, GSB and
            red soil that made them possible.
          </p>
        </div>
      </section>

      <section className="container-page py-16 space-y-14">
        {projects.map((p, i) => (
          <article
            key={p.title}
            className={`grid gap-8 md:grid-cols-2 md:items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
          >
            {/* Image Container with fixed aspect ratio */}
            <div className="overflow-hidden rounded-3xl shadow-[var(--shadow-elegant)] bg-muted/10">
              <div className="relative w-full aspect-[4/3]">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  loading="lazy" 
                  width={1200} 
                  height={800}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  onError={(e) => {
                    // Fallback if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.src = '/placeholder-project.jpg';
                    target.className = 'absolute inset-0 w-full h-full object-cover';
                  }}
                />
              </div>
            </div>
            
            <div>
              <div className="flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-widest text-accent">
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {p.location}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {p.completed}</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-primary sm:text-3xl">{p.title}</h2>
              <p className="mt-4 text-muted-foreground">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.materials.map((m) => (
                  <span key={m} className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-primary">
                    {m}
                  </span>
                ))}
              </div>
              <Button asChild className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
                <Link to="/quote">Enquire for similar project</Link>
              </Button>
            </div>
          </article>
        ))}
      </section>
    </SiteLayout>
  );
}