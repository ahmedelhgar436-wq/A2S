import { Star } from "lucide-react";
import type { Product, Review } from "@/types";
import { ProductCard } from "@/components/product/product-card";

export function RelatedProducts({ products }: { products: Product[] }) {
  if (!products.length) return null;
  return (
    <section className="container py-24">
      <h2 className="mb-10 font-display text-3xl italic">You May Also Like</h2>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export function ProductReviews({ reviews, rating, count }: { reviews: Review[]; rating: number; count: number }) {
  return (
    <section className="container border-t border-line py-24">
      <div className="mb-10 flex items-center gap-4">
        <h2 className="font-display text-3xl italic">Reviews</h2>
        <div className="flex items-center gap-1 text-sm text-smoke">
          <Star size={14} className="fill-ink text-ink" />
          {rating} ({count})
        </div>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {reviews.map((r) => (
          <div key={r.id} className="hairline pt-6">
            <div className="mb-2 flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={12} className={i < r.rating ? "fill-ink text-ink" : "text-line"} />
              ))}
            </div>
            <p className="font-medium">{r.title}</p>
            <p className="mt-2 text-sm text-smoke">{r.body}</p>
            <p className="eyebrow mt-3">{r.customerName}{r.verified && " · Verified Buyer"}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
