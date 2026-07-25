import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Star,
  Truck,
  Users,
} from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { categories, categoryImage, products } from "@/data/products";
import { reviews, averageRating } from "@/data/reviews";
import { site } from "@/data/site";
import hero from "@/assets/hero.jpeg";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "/" }, { rel: "preload", as: "image", href: hero, fetchpriority: "high" } as any],
  }),
  component: Home,
});

function Home() {
  const featured = products.slice(0, 8);
  
  const rotatingProducts = [
    "M SAND ?",
    "AGGREGATES ?",
    "REDSOIL ?",
    "SOIL ?"
  ];

  const rotatingNames = [
    "Chennai Radha Engineering Pvt Ltd",
    "Casa Grande Propcare Private Limited",
    "Chettinad Academy of Research and Education",
    "MTANDT Rentals Limited",
    "Hare Krishna Movement Chennai",
    "V U Associates",
    "G Square",
    "LNT",
    "Madras Race Club",
    "Madras School of Equitation",
    "IIT Madras",
    "Anna University",
    "Irrigation Products",
    "PMR Engineering College",
    "Don Bosco School of Excellence",
    "BVM School",
    "MAR Gregorios Public School",
    "Our Lady School Of Excellence",
    "Rangaswamy Matric Hr.Sec School",
    "Velankanni matric Hr Sec School",
    "Sun and Black Flowers",
    "Sun Sports",
    "Kamadhenu Infra",
    "Sangam Builders And Associates",
    "Sangeetha Constructions",
    "Delta Projects",
    "Samraj Construction Private Limited"
  ];

  const [currentProductIndex, setCurrentProductIndex] = useState(0);
  const [currentNameIndex, setCurrentNameIndex] = useState(0);
  const [isProductVisible, setIsProductVisible] = useState(true);
  const [isNameVisible, setIsNameVisible] = useState(true);

  // Rotate products
  useEffect(() => {
    const interval = setInterval(() => {
      setIsProductVisible(false);
      setTimeout(() => {
        setCurrentProductIndex((prevIndex) => (prevIndex + 1) % rotatingProducts.length);
        setIsProductVisible(true);
      }, 300);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Rotate client names
  useEffect(() => {
    const interval = setInterval(() => {
      setIsNameVisible(false);
      setTimeout(() => {
        setCurrentNameIndex((prevIndex) => (prevIndex + 1) % rotatingNames.length);
        setIsNameVisible(true);
      }, 300);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={hero} alt="" width={1920} height={1080} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        </div>
        <div className="container-page relative py-16 md:py-24 lg:py-36">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl text-white"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Trusted since {site.established}
            </div>
            
            <h1 className="mt-4 md:mt-5 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] sm:leading-[1.05]">
              <span className="block">Looking For</span>
              <span className="block relative h-[1.2em] sm:h-[1.1em] md:h-[1em]">
                <span 
                  className={`text-gradient-accent absolute left-0 transition-all duration-300 ${
                    isProductVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                  }`}
                >
                  {rotatingProducts[currentProductIndex]}
                </span>
                <span className="invisible">{rotatingProducts[0]}</span>
              </span>
              {/* <span className="block">?</span> */}
            </h1>
            
            <p className="mt-4 md:mt-5 max-w-xl text-sm sm:text-base text-white/85">
              {site.name} supplies premium construction sand, aggregates, red soil and full
              excavation services — delivered on time, priced honestly.
            </p>
            
            {/* Rotating Client Names */}
            <div className="mt-4 md:mt-6 overflow-hidden">
              <div className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 md:px-4 md:py-2 backdrop-blur">
                <span className="text-xs font-medium text-white/70 whitespace-nowrap">Trusted by:</span>
                <span 
                  className={`text-xs sm:text-sm font-semibold text-accent transition-all duration-300 ${
                    isNameVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                  }`}
                >
                  {rotatingNames[currentNameIndex]}
                </span>
              </div>
            </div>

            <div className="mt-6 md:mt-8 flex flex-wrap gap-2 sm:gap-3">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 text-sm sm:text-base"
              >
                <Link to="/quote">
                  Get Instant Quote <ArrowRight className="ml-1 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 bg-white/10 text-white hover:bg-white/20 text-sm sm:text-base"
              >
                <Link to="/products">Browse Products</Link>
              </Button>
            </div>
            
            <div className="mt-8 md:mt-10 grid max-w-lg grid-cols-3 gap-4 sm:gap-6 text-center">
              {[
                { n: "500+", l: "Projects" },
                { n: "40+", l: "Products" },
                { n: "8 yrs", l: "Experience" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-accent">
                    {s.n}
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-widest text-white/70">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="container-page py-16 md:py-20">
        <div className="grid gap-8 md:gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Who we are"
            title="A materials partner Chennai's builders trust."
            subtitle={`Established in ${site.established}, SSR Associates has grown into one of the region's most dependable suppliers of construction materials — combining honest pricing, strict quality control and reliable logistics for projects of every scale.`}
          />
          <div className="grid gap-3 sm:gap-4 sm:grid-cols-2">
            {[
              { icon: ShieldCheck, t: "IS-Certified Quality", d: "Every load meets IS 383 & MoRTH standards." },
              { icon: Truck, t: "On-Time Delivery", d: "Same-day dispatch across 150 km radius." },
              { icon: Award, t: "Honest Pricing", d: "Transparent per-ton rates, no hidden fees." },
              { icon: Users, t: "Dedicated Team", d: "Personal account manager for every project." },
            ].map((f) => (
              <div key={f.t} className="glass-card rounded-2xl p-4 sm:p-5">
                <f.icon className="h-7 w-7 sm:h-8 sm:w-8 text-accent" />
                <h3 className="mt-2 sm:mt-3 font-display text-sm sm:text-base font-bold text-primary">
                  {f.t}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-secondary/50 py-16 md:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Product categories"
            title="Everything your site needs, from one supplier."
            center
          />
          <div className="mt-8 md:mt-12 grid gap-4 sm:gap-5 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.key}
                to="/products"
                search={{ category: c.key }}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-primary"
              >
                <img
                  src={categoryImage(c.key)}
                  alt={c.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-110 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                  <h3 className="font-display text-base sm:text-lg font-bold">{c.name}</h3>
                  <p className="mt-1 line-clamp-2 text-[10px] sm:text-xs text-white/75">{c.blurb}</p>
                  <div className="mt-2 sm:mt-3 inline-flex items-center text-[10px] sm:text-xs font-semibold text-accent">
                    View products <ArrowRight className="ml-1 h-2 w-2 sm:h-3 sm:w-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container-page py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Featured" title="Popular this month" />
          <Button asChild variant="outline" className="border-primary/20 text-sm">
            <Link to="/products">
              View all products <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-8 md:mt-10 grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="gradient-primary py-16 md:py-20 text-primary-foreground">
        <div className="container-page">
          <div className="text-center">
            <p className="text-xs sm:text-sm uppercase tracking-wider text-muted-foreground">
              Why choose us
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 text-white">
              Six reasons Chennai's contractors keep coming back.
            </h2>
          </div>
          <div className="mt-8 md:mt-12 grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: ShieldCheck, t: "Quality Assured", d: "Every truckload passes silt, grain-size and moisture checks before dispatch." },
              { icon: Clock, t: "Punctual Delivery", d: "SLA-backed logistics — 90%+ orders arrive within promised window." },
              { icon: Award, t: "Fair Pricing", d: "Rates match market — no premium for reliability." },
              { icon: Truck, t: "Fleet Ownership", d: "Company-owned tippers mean no third-party delays." },
              { icon: Users, t: "Experienced Team", d: "8+ years serving builders, contractors and homeowners." },
              { icon: CheckCircle2, t: "GST Compliant", d: `GST ${site.gst} — proper invoicing for all orders.` },
            ].map((f) => (
              <div key={f.t} className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 backdrop-blur">
                <f.icon className="h-7 w-7 sm:h-8 sm:w-8 text-accent" />
                <h3 className="mt-3 sm:mt-4 font-display text-base sm:text-lg font-bold">{f.t}</h3>
                <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-primary-foreground/75">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-secondary/50 py-16 md:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Testimonials"
            title={`Rated ${averageRating.toFixed(1)}/5 by our customers`}
            center
          />
          <div className="mt-8 md:mt-12 grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-3">
            {reviews.slice(0, 3).map((r) => (
              <div key={r.name} className="glass-card rounded-2xl p-5 sm:p-6">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={
                        i < r.rating
                          ? "h-3 w-3 sm:h-4 sm:w-4 fill-accent text-accent"
                          : "h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground/40"
                      }
                    />
                  ))}
                </div>
                <p className="mt-3 sm:mt-4 text-sm text-foreground/85 leading-relaxed">"{r.text}"</p>
                <div className="mt-4 sm:mt-6 border-t border-border pt-4">
                  <div className="font-display font-bold text-primary text-sm sm:text-base">
                    {r.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {r.role} · {r.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-16 md:py-20">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl gradient-primary p-8 sm:p-10 md:p-16 text-primary-foreground">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative grid gap-6 md:gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold">
                Ready to place your order?
              </h2>
              <p className="mt-2 sm:mt-3 text-sm sm:text-base text-primary-foreground/80">
                Get pricing in minutes. Call us, WhatsApp, or fill out the quote form — we'll get
                back to you the same day.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3 md:justify-end">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 text-sm sm:text-base"
              >
                <Link to="/quote">Request Quote</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 bg-white/10 text-white hover:bg-white/20 text-sm sm:text-base"
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}