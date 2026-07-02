"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { lines, setQuantity, removeLine, subtotalCents } = useCartStore();

  if (lines.length === 0) {
    return (
      <div className="container flex flex-col items-center justify-center py-32 text-center">
        <h1 className="font-display text-3xl italic">Your bag is empty</h1>
        <p className="mt-3 text-smoke">Everything you add will show up here.</p>
        <Link href="/shop" className="btn-ink mt-8">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <h1 className="mb-10 font-display text-4xl italic">Your Bag</h1>
      <div className="grid gap-12 md:grid-cols-[1fr_360px]">
        <div className="flex flex-col divide-y divide-line">
          {lines.map((line) => (
            <div key={line.variantId} className="flex gap-4 py-6">
              <div className="relative h-32 w-24 shrink-0 overflow-hidden bg-surface">
                <Image src={line.image} alt={line.name} fill sizes="96px" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">{line.name}</p>
                    <p className="mt-1 text-sm text-smoke">{line.color} / {line.size}</p>
                  </div>
                  <button onClick={() => removeLine(line.variantId)} aria-label="Remove item">
                    <X size={16} className="text-smoke" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center border border-line">
                    <button
                      className="flex h-8 w-8 items-center justify-center"
                      onClick={() => setQuantity(line.variantId, Math.max(1, line.quantity - 1))}
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-8 text-center text-sm">{line.quantity}</span>
                    <button
                      className="flex h-8 w-8 items-center justify-center"
                      onClick={() => setQuantity(line.variantId, line.quantity + 1)}
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <span>{formatPrice(line.priceCents * line.quantity)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit border border-line p-6">
          <h2 className="eyebrow mb-6">Order Summary</h2>
          <div className="flex justify-between text-sm">
            <span className="text-smoke">Subtotal</span>
            <span>{formatPrice(subtotalCents())}</span>
          </div>
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-smoke">Shipping</span>
            <span>Calculated at checkout</span>
          </div>

          <div className="mt-4 flex border-b border-line pb-2">
            <input
              placeholder="Discount code"
              className="w-full bg-transparent text-sm placeholder:text-smoke focus:outline-none"
            />
            <button className="eyebrow shrink-0">Apply</button>
          </div>

          <div className="mt-6 flex justify-between border-t border-line pt-4 text-base">
            <span>Total</span>
            <span>{formatPrice(subtotalCents())}</span>
          </div>

          <Link href="/checkout" className="btn-ink mt-6 w-full">Checkout</Link>
        </div>
      </div>
    </div>
  );
}
