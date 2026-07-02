import type { Metadata } from "next";
import { products } from "@/lib/mock-data";
import { ProductCard } from "@/components/product/product-card";

export const metadata: Metadata = { title: "Wishlist" };

export default function WishlistPage() {
  const saved = products.slice(0, 2); // placeholder until wired to `wishlists` table
  return (
    <div className="container py-12">
      <h1 className="mb-10 font-display text-5xl italic">Wishlist</h1>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {saved.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
