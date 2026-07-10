import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, ChevronRight, Star, Truck } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/ProductCard";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Button } from "@/components/ui/button";
import { getProduct, getRelated } from "@/data/products";
import { reviews } from "@/data/reviews";
import { whatsappLink } from "@/data/site";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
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
        { property: "og:url", content: `/products/${p.slug}` },
      ],
      links: [{ rel: "canonical", href: `/products/${p.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            description: p.description,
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
    <SiteLayout>
      <div className="container-page py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-primary">Product not found</h1>
        <p className="mt-3 text-muted-foreground">The product you're looking for may have been renamed or removed.</p>
        <Button asChild className="mt-6"><Link to="/products">Browse all products</Link></Button>
      </div>
    </SiteLayout>
  ),
  component: ProductDetail,
});

function ProductDetail() {
  const loaderData = Route.useLoaderData() as ReturnType<typeof getProduct> extends undefined ? never : { product: NonNullable<ReturnType<typeof getProduct>> };
  const product = loaderData.product;
  const related = getRelated(product);
  const productReviews = reviews.slice(0, 3);


  return (
    <SiteLayout>
      <div className="container-page pt-8">
        <nav className="flex items-center gap-1 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-accent">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/products" className="hover:text-accent">Products</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-primary truncate">{product.name}</span>
        </nav>
      </div>

      <section className="container-page py-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="overflow-hidden rounded-3xl border border-border bg-secondary">
              <img
                src={product.image}
                alt={product.name}
                width={1024}
                height={768}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="aspect-square overflow-hidden rounded-xl border border-border bg-secondary">
                  <img src={product.image} alt="" loading="lazy" className="h-full w-full object-cover opacity-80 hover:opacity-100" />
                </div>
              ))}
            </div>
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
                {product.rating.toFixed(1)} · {product.reviews} reviews
              </span>
            </div>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-4xl font-bold text-primary">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-muted-foreground">/ {product.unit}</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Minimum order: <span className="font-semibold text-primary">{product.moq}</span> ·
              GST extra
            </p>

            <p className="mt-6 text-foreground/80 leading-relaxed">{product.description}</p>

            <div className="mt-6 flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-4">
              <Truck className="h-6 w-6 text-accent" />
              <div className="text-sm">
                <div className="font-semibold text-primary">Free site inspection</div>
                <div className="text-muted-foreground">Same-day dispatch across Chennai</div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Link to="/quote" search={{ product: product.slug }}>Get Quote</Link>
              </Button>
              <a
                href={whatsappLink(`Hi, I'm interested in ${product.name} (₹${product.price}/${product.unit}). Please share more details.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-md px-6 text-sm font-semibold text-white shadow transition hover:opacity-90"
                style={{ backgroundColor: "oklch(0.68 0.18 145)" }}
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIFICATIONS */}
      <section className="container-page py-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-primary">Specifications</h2>
            <div className="mt-6 overflow-hidden rounded-2xl border border-border">
              <table className="w-full text-sm">
                <tbody>
                  {Object.entries(product.specs).map(([k, v], i) => (
                    <tr key={k} className={i % 2 ? "bg-secondary/40" : "bg-card"}>
                      <td className="px-5 py-3 font-semibold text-primary">{k}</td>
                      <td className="px-5 py-3 text-foreground/80">{v}</td>
                    </tr>
                  ))}
                  <tr className="bg-secondary/40">
                    <td className="px-5 py-3 font-semibold text-primary">Price</td>
                    <td className="px-5 py-3 text-foreground/80">
                      ₹{product.price.toLocaleString("en-IN")} / {product.unit}
                    </td>
                  </tr>
                  <tr className="bg-card">
                    <td className="px-5 py-3 font-semibold text-primary">Minimum Order</td>
                    <td className="px-5 py-3 text-foreground/80">{product.moq}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-primary">Applications</h2>
            <ul className="mt-6 space-y-3">
              {product.applications.map((a) => (
                <li key={a} className="flex gap-3 rounded-xl border border-border bg-card p-4">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-foreground/85">{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="container-page py-10">
        <h2 className="font-display text-2xl font-bold text-primary">Customer reviews</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {productReviews.map((r) => (
            <div key={r.name} className="rounded-2xl border border-border bg-card p-6">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={i < r.rating ? "h-4 w-4 fill-accent text-accent" : "h-4 w-4 text-muted-foreground/40"} />
                ))}
              </div>
              <p className="mt-3 text-sm text-foreground/80">"{r.text}"</p>
              <div className="mt-4 text-sm">
                <div className="font-semibold text-primary">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.location} · {r.date}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ENQUIRY */}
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

      {/* RELATED */}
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
    </SiteLayout>
  );
}
