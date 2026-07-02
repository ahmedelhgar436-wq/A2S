import type { Metadata } from "next";
import { products } from "@/lib/mock-data";
import { ProductCard } from "@/components/product/product-card";

export const metadata: Metadata = { title: "Sale" };

export default function SalePage() {
  const items = products.filter((p) => p.isOnSale);
  return (
    <div className="container py-12">
      <h1 className="mb-2 font-display text-5xl italic">Sale</h1>
      <p className="mb-10 text-sm text-smoke">{items.length} pieces reduced</p>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
