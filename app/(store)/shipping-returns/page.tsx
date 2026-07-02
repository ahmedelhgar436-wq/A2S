import type { Metadata } from "next";

export const metadata: Metadata = { title: "Shipping & Returns" };

export default function ShippingReturnsPage() {
  return (
    <div className="container max-w-2xl py-20">
      <h1 className="mb-10 font-display text-4xl italic">Shipping & Returns</h1>
      <div className="flex flex-col gap-8 text-sm text-smoke">
        <section>
          <h2 className="eyebrow mb-2 text-ink">Shipping</h2>
          <p>Domestic orders ship in 1–2 business days via standard (3–6 days) or express (1–2 days). International shipping is available to most countries at checkout-calculated rates.</p>
        </section>
        <section>
          <h2 className="eyebrow mb-2 text-ink">Returns</h2>
          <p>Items may be returned within 30 days of delivery if unworn, unwashed, and with original tags. Refunds post to your original payment method within 5–10 business days of receipt.</p>
        </section>
        <section>
          <h2 className="eyebrow mb-2 text-ink">Exchanges</h2>
          <p>Start an exchange from Order History → Track Order, or contact us and we'll handle it manually.</p>
        </section>
      </div>
    </div>
  );
}
