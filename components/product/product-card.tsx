"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const [wishlisted, setWishlisted] = useState(false);
  const primary = product.images[0];
  const secondary = product.images[1] ?? product.images[0];
  const inStock = product.variants.some((v) => v.stock > 0);

  return (
    <div className="group relative">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-surface">
          <Image
            src={primary.url}
            alt={primary.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-opacity duration-700 ease-signature group-hover:opacity-0"
          />
          <Image
            src={secondary.url}
            alt={secondary.alt}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover opacity-0 transition-opacity duration-700 ease-signature group-hover:opacity-100"
          />

          {product.isOnSale && (
            <span className="eyebrow absolute left-3 top-3 bg-ink px-2 py-1 text-paper">Sale</span>
          )}
          {!inStock && (
            <span className="eyebrow absolute left-3 top-3 bg-paper/90 px-2 py-1 text-ink">Sold Out</span>
          )}

          <button
            aria-label="Add to wishlist"
            onClick={(e) => {
              e.preventDefault();
              setWishlisted((v) => !v);
            }}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-paper/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          >
            <Heart size={14} className={cn(wishlisted && "fill-ink")} />
          </button>
        </div>

        <div className="mt-4 flex items-start justify-between gap-2">
          <div>
            <h3 className="font-body text-sm text-ink">{product.name}</h3>
            <p className="mt-1 text-xs text-smoke">
              {product.variants[0]?.color}
            </p>
          </div>
          <div className="text-right text-sm">
            {product.salePriceCents ? (
              <div className="flex flex-col items-end">
                <span className="text-smoke line-through">{formatPrice(product.priceCents)}</span>
                <span className="text-ink">{formatPrice(product.salePriceCents)}</span>
              </div>
            ) : (
              <span className="text-ink">{formatPrice(product.priceCents)}</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
