"use client";

import { useMemo, useState } from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

export function ProductOptions({ product }: { product: Product }) {
  const colors = useMemo(() => [...new Set(product.variants.map((v) => v.color))], [product]);
  const [color, setColor] = useState(colors[0]);
  const sizesForColor = product.variants.filter((v) => v.color === color);
  const [size, setSize] = useState<string | null>(null);
  const addLine = useCartStore((s) => s.addLine);

  const selectedVariant = product.variants.find((v) => v.color === color && v.size === size);
  const price = product.salePriceCents ?? product.priceCents;

  function handleAddToCart() {
    if (!selectedVariant) {
      toast.error("Select a size first.");
      return;
    }
    if (selectedVariant.stock === 0) {
      toast.error("This size is sold out.");
      return;
    }
    addLine({
      productId: product.id,
      variantId: selectedVariant.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0].url,
      size: selectedVariant.size,
      color: selectedVariant.color,
      priceCents: price,
      quantity: 1,
    });
    toast.success("Added to bag.");
  }

  return (
    <div>
      <p className="eyebrow mb-3">{product.collectionIds.length ? "New Season" : ""}</p>
      <h1 className="font-display text-4xl">{product.name}</h1>
      <div className="mt-3 flex items-baseline gap-3">
        {product.salePriceCents ? (
          <>
            <span className="text-smoke line-through">{formatPrice(product.priceCents)}</span>
            <span className="text-lg">{formatPrice(product.salePriceCents)}</span>
          </>
        ) : (
          <span className="text-lg">{formatPrice(product.priceCents)}</span>
        )}
      </div>

      <p className="mt-6 max-w-md text-sm leading-relaxed text-smoke">{product.description}</p>

      <div className="mt-8">
        <p className="eyebrow mb-3">Color — {color}</p>
        <div className="flex gap-2">
          {colors.map((c) => {
            const hex = product.variants.find((v) => v.color === c)?.colorHex;
            return (
              <button
                key={c}
                onClick={() => { setColor(c); setSize(null); }}
                className={cn(
                  "h-8 w-8 rounded-full border-2 transition-all",
                  color === c ? "border-ink" : "border-transparent"
                )}
                style={{ backgroundColor: hex }}
                aria-label={c}
              />
            );
          })}
        </div>
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <p className="eyebrow">Size</p>
          <button className="underline-reveal text-xs text-smoke">Size Guide</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {sizesForColor.map((v) => (
            <button
              key={v.id}
              disabled={v.stock === 0}
              onClick={() => setSize(v.size)}
              className={cn(
                "flex h-11 min-w-11 items-center justify-center border px-3 text-sm transition-colors",
                v.stock === 0 && "cursor-not-allowed border-line text-line line-through",
                v.stock > 0 && size === v.size && "border-ink bg-ink text-paper",
                v.stock > 0 && size !== v.size && "border-line hover:border-ink"
              )}
            >
              {v.size}
            </button>
          ))}
        </div>
        {selectedVariant && selectedVariant.stock > 0 && selectedVariant.stock <= 5 && (
          <p className="mt-3 text-xs text-smoke">Only {selectedVariant.stock} left in stock</p>
        )}
      </div>

      <div className="mt-8 flex gap-3">
        <button onClick={handleAddToCart} className="btn-ink flex-1">
          Add to Bag
        </button>
        <button aria-label="Add to wishlist" className="flex h-[54px] w-[54px] shrink-0 items-center justify-center border border-line">
          <Heart size={18} />
        </button>
      </div>

      <details className="hairline mt-10 pt-4">
        <summary className="eyebrow cursor-pointer">Specifications</summary>
        <dl className="mt-4 flex flex-col gap-2 text-sm">
          {Object.entries(product.specifications).map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-line pb-2">
              <dt className="text-smoke">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}
