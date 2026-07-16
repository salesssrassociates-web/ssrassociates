import { createFileRoute } from "@tanstack/react-router";
import { Award, HeartHandshake, Target, Users } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";
import hero from "@/assets/about.jpg";
// Import your additional images (you'll need to add these to your assets folder)
import staff from "@/assets/project6.jpg";
import warehouse from "@/assets/project4.jpg";
import product from "@/assets/project3.jpg";
import vehicle from "@/assets/project2.jpg";
import material1 from "@/assets/project1.jpg";
import material2 from "@/assets/project5.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About ${site.name} — Chennai's Construction Material Supplier` },
      { name: "description", content: `Learn about ${site.name}, a family-run supplier of construction sand, aggregates and excavation services based in Aminjikarai, Chennai. Established ${site.established}.` },
      { property: "og:title", content: `About ${site.name}` },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden gradient-primary py-24 text-primary-foreground">
        <div className="container-page">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent">About us</div>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl md:text-6xl">
            Built on trust. <br />Delivered by tipper.
          </h1>
          <p className="mt-5 max-w-2xl text-primary-foreground/80">
            Since {site.established}, {site.name} has been a dependable partner to Chennai's
            builders, contractors and homeowners — supplying quality construction materials with
            honest pricing and reliable service.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div className="space-y-4">
              {/* Large Image */}
              <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-elegant)] transition-transform duration-300 hover:scale-[1.02]">
                <img 
                  src={hero} 
                  alt="SSR Associates yard" 
                  loading="lazy" 
                  width={1920} 
                  height={1080} 
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              
             
            </div>
            
            <div>
              <SectionHeading eyebrow="Our story" title="From one tipper to Chennai's trusted materials partner." />
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  SSR Associates was founded in {site.established} with a simple idea: builders
                  deserve a supplier who shows up on time, delivers exactly what was ordered, and
                  charges a fair price.
                </p>
                <p>
                  Today we serve residential, commercial and infrastructure projects across Chennai,
                  Thiruvallur, Kanchipuram and Chengalpattu — with a growing fleet, in-house quality
                  checks, and long-standing relationships with the region's best quarries.
                </p>
                <p>
                  Whether you need 5 tonnes of plastering sand or 5,000 tonnes of aggregate for a
                  highway job, our team treats every order the same way — quickly, cleanly and with
                  complete transparency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full width image section */}
      <section className="py-20 bg-secondary/30">
        <div className="container-page">
          <SectionHeading eyebrow="Our gallery" title="Behind the scenes" center />
          <div className="mt-12">
            <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
              {[
                { src: staff, alt: "Our dedicated staff", label: "Team" },
                { src: warehouse, alt: "Material warehouse", label: "Warehouse" },
                { src: product, alt: "Product display", label: "Quality" },
                { src: vehicle, alt: "Loading vehicle", label: "Fleet" },
                { src: material1, alt: "Construction materials", label: "Materials" },
                { src: material2, alt: "Material storage", label: "Storage" },
              ].map((img) => (
                <div 
                  key={img.alt}
                  className="group relative overflow-hidden rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-[1.05]"
                >
                  <img 
                    src={img.src} 
                    alt={img.alt}
                    loading="lazy"
                    width={600}
                    height={400}
                    className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute bottom-3 left-3 text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {img.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-20">
        <div className="container-page">
          <SectionHeading eyebrow="What drives us" title="Our values" center />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Award, t: "Quality First", d: "IS-certified materials. No shortcuts, ever." },
              { icon: HeartHandshake, t: "Honest Pricing", d: "One transparent rate for everyone." },
              { icon: Target, t: "Precision Delivery", d: "The right material, right on time." },
              { icon: Users, t: "Long Relationships", d: "70% of our business comes from repeat customers." },
            ].map((v) => (
              <div key={v.t} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <v.icon className="h-10 w-10 text-accent" />
                <h3 className="mt-4 font-display text-lg font-bold text-primary">{v.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="rounded-3xl border border-border bg-card p-10 shadow-sm sm:p-14">
          <div className="grid gap-6 sm:grid-cols-4 text-center">
            <div>
              <div className="font-display text-4xl font-bold text-accent">8+</div>
              <div className="mt-1 text-sm uppercase tracking-widest text-muted-foreground">Years</div>
            </div>
            <div>
              <div className="font-display text-4xl font-bold text-accent">500+</div>
              <div className="mt-1 text-sm uppercase tracking-widest text-muted-foreground">Projects</div>
            </div>
            <div>
              <div className="font-display text-4xl font-bold text-accent">40+</div>
              <div className="mt-1 text-sm uppercase tracking-widest text-muted-foreground">Products</div>
            </div>
            <div>
              <div className="font-display text-4xl font-bold text-accent">300 km</div>
              <div className="mt-1 text-sm uppercase tracking-widest text-muted-foreground">Delivery Radius</div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}