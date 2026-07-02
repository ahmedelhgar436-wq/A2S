import { Star } from "lucide-react";
import type { Review } from "@/types";

export function ReviewsSection({ reviews }: { reviews: Review[] }) {
  return (
    <section className="container py-24">
      <h2 className="mb-12 font-display text-4xl italic">What They're Saying</h2>
      <div className="grid gap-8 md:grid-cols-3">
        {reviews.map((r) => (
          <div key={r.id} className="hairline pt-6">
            <div className="mb-3 flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} className={i < r.rating ? "fill-ink text-ink" : "text-line"} />
              ))}
            </div>
            <p className="font-display text-lg italic leading-snug">"{r.title}"</p>
            <p className="mt-3 text-sm text-smoke">{r.body}</p>
            <p className="eyebrow mt-4">{r.customerName}{r.verified && " · Verified Buyer"}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
