"use client";

import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const { lines, subtotalCents } = useCartStore();

  return (
    <div className="container py-12">
      <h1 className="mb-10 font-display text-4xl italic">Checkout</h1>
      <div className="grid gap-12 md:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-10">
          <section>
            <h2 className="eyebrow mb-4">Contact</h2>
            <input className="input" type="email" placeholder="Email" required />
          </section>

          <section>
            <h2 className="eyebrow mb-4">Shipping Address</h2>
            <div className="grid grid-cols-2 gap-4">
              <input className="input col-span-2" placeholder="Full Name" required />
              <input className="input col-span-2" placeholder="Address" required />
              <input className="input" placeholder="City" required />
              <input className="input" placeholder="Postal Code" required />
              <input className="input col-span-2" placeholder="Country" required />
            </div>
          </section>

          <section>
            <h2 className="eyebrow mb-4">Payment</h2>
            <div className="flex flex-col gap-3 border border-line p-4">
              <label className="flex items-center gap-2 text-sm">
                <input type="radio" name="payment" defaultChecked className="accent-ink" /> Credit / Debit Card
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="radio" name="payment" className="accent-ink" /> PayPal
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="radio" name="payment" className="accent-ink" /> Apple Pay
              </label>
            </div>
            <p className="mt-3 text-xs text-smoke">
              Payment processing wires to Stripe or your preferred provider — this UI collects
              the intent; actual card capture happens in a PCI-compliant Stripe Element.
            </p>
          </section>

          <button className="btn-ink w-fit">Place Order — {formatPrice(subtotalCents())}</button>
        </div>

        <div className="h-fit border border-line p-6">
          <h2 className="eyebrow mb-6">Order Summary</h2>
          <div className="flex flex-col gap-4">
            {lines.map((l) => (
              <div key={l.variantId} className="flex justify-between text-sm">
                <span>{l.name} × {l.quantity}</span>
                <span>{formatPrice(l.priceCents * l.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-between border-t border-line pt-4">
            <span>Total</span>
            <span>{formatPrice(subtotalCents())}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
