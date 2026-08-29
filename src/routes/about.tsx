import { createFileRoute } from "@tanstack/react-router";
import { Award, HeartHandshake, Target, Users } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";
import hero from "@/assets/ssr-brand.jpg";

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
          {/* <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl md:text-6xl">
            Built on trust. <br />Delivered by tipper.
          </h1> */}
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
              <SectionHeading eyebrow="About Us" title="Wholesaler, Retailer & Trader of Quality Construction Materials" />
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  Established in the year 2018, <strong>SSR Associates</strong> are Wholesaler, Retailer and Trader of 
                  Construction Sand, Construction Stone, Stone Dust, and Silica Sand. We direct all our activities 
                  to cater to the expectations of customers by providing them excellent quality products as per 
                  their gratification.
                </p>
                <p>
                  Moreover, we follow moral business policies and crystal pure transparency in all our transactions 
                  to keep healthy relations with our customers.
                </p>
                <p>
                  For our accomplishment story, we are grateful to our <strong>Mrs. Sudarvizhi</strong>, whose 
                  continual backing and direction have been useful to us for attaining exponential development in 
                  the current market.
                </p>
              </div>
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