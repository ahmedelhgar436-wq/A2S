import type { Metadata } from "next";
import { ShopFilters } from "@/components/shop/filters";
import { SortSelect } from "@/components/shop/sort-select";
import { ProductCard } from "@/components/product/product-card";
import { products } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Shop All",
  description: "The full KOVA catalog — structured essentials, outerwear, and accessories.",
};

export default function ShopPage() {
  return (
    <div className="container py-12">
      <div className="mb-10">
        <h1 className="font-display text-5xl italic">Shop All</h1>
        <p className="mt-2 text-sm text-smoke">{products.length} pieces</p>
      </div>

      <div className="flex flex-col gap-10 md:flex-row">
        <ShopFilters />
        <div className="flex-1">
          <div className="mb-6 flex justify-end">
            <SortSelect />
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 3} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
