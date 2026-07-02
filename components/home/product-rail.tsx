import Link from "next/link";
import type { Product } from "@/types";
import { ProductCard } from "@/components/product/product-card";

export function ProductRail({
  title,
  subtitle,
  products,
  viewAllHref,
}: {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllHref: string;
}) {
  return (
    <section className="container py-24">
      <div className="mb-12 flex items-end justify-between">
        <div>
          <h2 className="font-display text-4xl italic">{title}</h2>
          {subtitle && <p className="mt-2 text-sm text-smoke">{subtitle}</p>}
        </div>
        <Link href={viewAllHref} className="underline-reveal eyebrow hidden md:block">
          View All
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {products.map((p, i) => (
          <ProductCard key={p.id} product={p} priority={i < 2} />
        ))}
      </div>
    </section>
  );
}
