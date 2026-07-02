import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms of Service" };
export default function TermsPage() {
  return (
    <div className="container max-w-2xl py-20 text-sm text-smoke">
      <h1 className="mb-10 font-display text-4xl italic text-ink">Terms of Service</h1>
      <p>This placeholder should be replaced with counsel-reviewed terms covering purchases, pricing errors, intellectual property, acceptable use, and dispute resolution before launch.</p>
    </div>
  );
}
