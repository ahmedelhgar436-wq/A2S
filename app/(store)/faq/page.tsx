import type { Metadata } from "next";

export const metadata: Metadata = { title: "FAQ" };

const FAQS = [
  { q: "What sizing should I order?", a: "Check the Size Guide on each product page — most pieces are true to size unless noted as oversized/boxed." },
  { q: "How long does shipping take?", a: "Standard shipping is 3–6 business days domestically, 7–14 internationally." },
  { q: "What's your return policy?", a: "30 days from delivery, unworn with tags attached. See Shipping & Returns for the full policy." },
  { q: "Do you restock sold-out sizes?", a: "Core styles typically restock; limited drops usually do not." },
];

export default function FaqPage() {
  return (
    <div className="container max-w-2xl py-20">
      <h1 className="mb-10 font-display text-4xl italic">Frequently Asked Questions</h1>
      <div className="flex flex-col divide-y divide-line">
        {FAQS.map((f) => (
          <details key={f.q} className="py-5">
            <summary className="cursor-pointer text-sm font-medium">{f.q}</summary>
            <p className="mt-3 text-sm text-smoke">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
