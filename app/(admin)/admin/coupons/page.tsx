export default function AdminCouponsPage() {
  return (
    <div className="p-8">
      <h1 className="font-display text-3xl">Discount Codes</h1>
      <p className="mt-2 max-w-lg text-sm text-smoke">
        CRUD over the `coupons` table (code, type: percentage/fixed, value, expiry). The
        cart/checkout "Apply" field validates against this table directly.
      </p>
    </div>
  );
}
