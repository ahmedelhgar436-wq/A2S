import type { Metadata } from "next";
import { products } from "@/lib/mock-data";
import { ProductCard } from "@/components/product/product-card";

export const metadata: Metadata = { title: "New Arrivals" };

export default function NewArrivalsPage() {
  const items = products.filter((p) => p.isNewArrival);
  return (
    <div className="container py-12">
      <h1 className="mb-2 font-display text-5xl italic">New Arrivals</h1>
      <p className="mb-10 text-sm text-smoke">{items.length} pieces just landed</p>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
