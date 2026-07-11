import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import hero from "@/assets/blue-metal.jpg";
import sandImg from "@/assets/cat-sand.jpg";
import aggregateImg from "@/assets/cat-aggregate.jpg";
import riverImg from "@/assets/cat-river.jpg";
import redsoilImg from "@/assets/cat-redsoil.jpg";
import excavationImg from "@/assets/m-sand-in-thiruvallur.jpg";
import dustImg from "@/assets/cat-dust.jpg";
import p1 from "@/assets/construction-gravel-stone.jpg";
import p2 from "@/assets/crushed-stone-in-thiruvallur.jpg";
import p3 from "@/assets/river-sand.jpg";

const shots: { src: string; alt: string; span?: string }[] = [
  { src: hero, alt: "SSR Associates quarry yard", span: "md:col-span-2 md:row-span-2" },
  { src: sandImg, alt: "Gray M Sand" },
  { src: aggregateImg, alt: "20mm crushed stone aggregate" },
  { src: riverImg, alt: "Natural river sand" },
  { src: redsoilImg, alt: "Garden red soil" },
  { src: dustImg, alt: "Quarry stone dust" },
  { src: excavationImg, alt: "Excavation site" },
  { src: p1, alt: "Residential tower foundation" },
  { src: p2, alt: "Highway construction" },
  { src: p3, alt: "Apartment block construction" },
];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — SSR Associates | Sand, Aggregates & Site Photos" },
      { name: "description", content: "Photo gallery of SSR Associates products, project sites and delivery operations across Chennai and Tamil Nadu." },
      { property: "og:title", content: "Gallery — SSR Associates" },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <SiteLayout>
      <section className="gradient-primary py-16 text-primary-foreground">
        <div className="container-page">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent">Gallery</div>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">On the ground.</h1>
          <p className="mt-4 max-w-2xl text-primary-foreground/80">
            A look at our yard, products and completed project sites.
          </p>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4">
          {shots.map((s, i) => (
            <div
              key={i}
              className={`group overflow-hidden rounded-2xl bg-secondary ${s.span ?? ""}`}
            >
              <img
                src={s.src}
                alt={s.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
