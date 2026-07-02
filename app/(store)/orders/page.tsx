import type { Metadata } from "next";
export const metadata: Metadata = { title: "Order History" };
export default function OrderHistoryPage() {
  return (
    <div className="container max-w-2xl py-20">
      <h1 className="mb-10 font-display text-4xl italic">Order History</h1>
      <p className="text-sm text-smoke">Signed-in customers see their orders here, pulled from the `orders` table (filtered to their own via RLS) with live tracking status.</p>
    </div>
  );
}
