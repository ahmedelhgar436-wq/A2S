import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy" };
export default function PrivacyPage() {
  return (
    <div className="container max-w-2xl py-20 text-sm text-smoke">
      <h1 className="mb-10 font-display text-4xl italic text-ink">Privacy Policy</h1>
      <p>This placeholder policy should be replaced with counsel-reviewed language before launch. It should cover what customer data KOVA collects (account, order, and browsing data), how it's stored (Supabase, encrypted at rest), how it's used, and how customers can request deletion or export.</p>
    </div>
  );
}
