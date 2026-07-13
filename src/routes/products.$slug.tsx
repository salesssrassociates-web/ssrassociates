// routes/products/$slug.tsx
import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, ChevronRight, Package, Phone, ShieldCheck, Star, Truck, Mail, X, ChevronLeft, ChevronRight as ChevronRightIcon } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Button } from "@/components/ui/button";
import { ProductReviewForm, useLocalReviews } from "@/components/ProductReviewForm";
import { ShareButtons } from "@/components/ShareButtons";
import { getProduct, getRelated, type Product } from "@/data/products";
import { reviews as staticReviews } from "@/data/reviews";
import { site, telLink, whatsappLink } from "@/data/site";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData)
      return { meta: [{ title: "Product not found" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.product;
    const title = `${p.name} — ₹${p.price}/${p.unit} | SSR Associates`;
    const desc = `${p.name} at ₹${p.price} per ${p.unit}. MOQ ${p.moq}. ${p.description.slice(0, 120)}`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "product" },
        { property: "og:url", content: `/products/${params.slug}` },
        { property: "og:image", content: p.image },
        { name: "twitter:image", content: p.image },
      ],
      links: [{ rel: "canonical", href: `/products/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            description: p.description,
            image: [p.image],
            sku: p.slug,
            category: p.category,
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              price: p.price,
              availability: "https://schema.org/InStock",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: p.rating,
              reviewCount: p.reviews,
            },
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-page py-24 text-center">
      <h1 className="font-display text-3xl font-bold text-primary">Product not found</h1>
      <p className="mt-3 text-muted-foreground">The product you're looking for may have been renamed or removed.</p>
      <Button asChild className="mt-6"><Link to="/products">Browse all products</Link></Button>
    </div>
  ),
  component: ProductDetail,
});

function ProductDetail() {
  const { product } = Route.useLoaderData() as { product: Product };
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, []);

  const related = getRelated(product);
  const { items: localReviews } = useLocalReviews(product.slug);

  // Get the first image only
  const mainImage = product.gallery?.[0] || product.image;

  const shownReviews = [
    ...localReviews.map((r) => ({
      name: r.name,
      rating: r.rating,
      text: r.comment,
      location: "",
      date: r.date,
    })),
    ...staticReviews.slice(0, 3).map((r) => ({
      name: r.name,
      rating: r.rating,
      text: r.text,
      location: r.location,
      date: r.date,
    })),
  ];

  const waMsg = `Hi, I'm interested in ${product.name} (₹${product.price}/${product.unit}). Please share more details.`;

  return (
    <>
      <div className="container-page pt-8">
        <nav className="flex items-center gap-1 text-xs text-muted-foreground" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-accent">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/products" className="hover:text-accent">Products</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-primary truncate">{product.name}</span>
        </nav>
      </div>

      <section className="container-page py-10">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Single Image Display - No Lightbox */}
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-white">
            <img
              src={mainImage}
              alt={product.name}
              className="h-full w-full object-contain"
            />
          </div>

          <div>
            <div className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-accent">
              {product.category.replace(/-/g, " ")}
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold text-primary sm:text-4xl">
              {product.name}
            </h1>
            <div className="mt-3 flex items-center gap-2 text-sm">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={
                      i < Math.round(product.rating)
                        ? "h-4 w-4 fill-accent text-accent"
                        : "h-4 w-4 text-muted-foreground/40"
                    }
                  />
                ))}
              </div>
              <span className="text-muted-foreground">
                {product.rating.toFixed(1)} · {product.reviews + localReviews.length} reviews
              </span>
            </div>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-4xl font-bold text-primary">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-muted-foreground">/ {product.unit}</span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl border border-border bg-card p-3">
                <Package className="h-4 w-4 text-accent" />
                <div className="mt-1 text-muted-foreground">Min Order</div>
                <div className="font-semibold text-primary">{product.moq}</div>
              </div>
              <div className="rounded-xl border border-border bg-card p-3">
                <ShieldCheck className="h-4 w-4 text-accent" />
                <div className="mt-1 text-muted-foreground">Availability</div>
                <div className="font-semibold text-primary">{product.availability}</div>
              </div>
              <div className="rounded-xl border border-border bg-card p-3">
                <Truck className="h-4 w-4 text-accent" />
                <div className="mt-1 text-muted-foreground">Dispatch</div>
                <div className="font-semibold text-primary">Same day</div>
              </div>
            </div>

            <p className="mt-6 text-foreground/80 leading-relaxed">{product.description}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link to="/quote" search={{ product: product.slug }}>Get Quote</Link>
              </Button>
              <a
                href={whatsappLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-md px-6 text-sm font-semibold text-white shadow transition hover:opacity-90"
                style={{ backgroundColor: "oklch(0.68 0.18 145)" }}
              >
                WhatsApp
              </a>
              <a
                href={telLink(site.phones[0])}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-card px-5 text-sm font-semibold text-primary transition hover:bg-secondary"
              >
                <Phone className="h-4 w-4" /> Call
              </a>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${product.name}`)}&body=${encodeURIComponent(waMsg)}`}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-card px-5 text-sm font-semibold text-primary transition hover:bg-secondary"
              >
                <Mail className="h-4 w-4" /> Email
              </a>
            </div>

            <div className="mt-6">
              <ShareButtons title={product.name} path={`/products/${product.slug}`} />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-primary">Specifications</h2>
            <div className="mt-6 overflow-hidden rounded-2xl border border-border">
              <table className="w-full text-sm">
                <tbody>
                  <SpecRow k="Price" v={`₹${product.price.toLocaleString("en-IN")} / ${product.unit}`} i={0} />
                  <SpecRow k="Minimum Order" v={product.moq} i={1} />
                  {product.material && <SpecRow k="Material" v={product.material} i={2} />}
                  {product.color && <SpecRow k="Color" v={product.color} i={3} />}
                  {Object.entries(product.specs).map(([k, v], i) => (
                    <SpecRow key={k} k={k} v={v} i={i + 4} />
                  ))}
                  <SpecRow k="Country of Origin" v="India" i={99} />
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-primary">Applications & Benefits</h2>
            <ul className="mt-6 space-y-3">
              {product.applications.map((a) => (
                <li key={a} className="flex gap-3 rounded-xl border border-border bg-card p-4">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-foreground/85">{a}</span>
                </li>
              ))}
              <li className="flex gap-3 rounded-xl border border-border bg-card p-4">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span className="text-foreground/85">Quality-tested to IS standards with certified sourcing.</span>
              </li>
              <li className="flex gap-3 rounded-xl border border-border bg-card p-4">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span className="text-foreground/85">Bulk delivery across Chennai & Thiruvallur with GST invoice.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="container-page py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-primary">Customer reviews</h2>
            <div className="mt-2 flex items-center gap-2 text-sm">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={i < Math.round(product.rating) ? "h-4 w-4 fill-accent text-accent" : "h-4 w-4 text-muted-foreground/40"} />
                ))}
              </div>
              <span className="font-semibold text-primary">{product.rating.toFixed(1)}</span>
              <span className="text-muted-foreground">based on {product.reviews + localReviews.length} reviews</span>
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="grid gap-4 lg:col-span-2 md:grid-cols-2">
            {shownReviews.map((r, i) => (
              <div key={i} className="rounded-2xl border border-border bg-card p-6">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className={j < r.rating ? "h-4 w-4 fill-accent text-accent" : "h-4 w-4 text-muted-foreground/40"} />
                  ))}
                </div>
                <p className="mt-3 text-sm text-foreground/80">"{r.text}"</p>
                <div className="mt-4 text-sm">
                  <div className="font-semibold text-primary">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{[r.location, r.date].filter(Boolean).join(" · ")}</div>
                </div>
              </div>
            ))}
          </div>
          <ProductReviewForm slug={product.slug} />
        </div>
      </section>

      <section className="container-page py-10">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="font-display text-2xl font-bold text-primary">Send an enquiry</h2>
            <p className="mt-3 text-muted-foreground">
              Tell us the quantity and location. We'll respond with a confirmed quote the same day.
            </p>
          </div>
          <EnquiryForm defaultProduct={product.name} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-page py-10">
          <h2 className="font-display text-2xl font-bold text-primary">Related products</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function SpecRow({ k, v, i }: { k: string; v: string; i: number }) {
  return (
    <tr className={i % 2 ? "bg-secondary/40" : "bg-card"}>
      <td className="px-5 py-3 font-semibold text-primary">{k}</td>
      <td className="px-5 py-3 text-foreground/80">{v}</td>
    </tr>
  );
}