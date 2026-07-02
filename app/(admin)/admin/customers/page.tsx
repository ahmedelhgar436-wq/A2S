export default function AdminCustomersPage() {
  return (
    <div className="p-8">
      <h1 className="font-display text-3xl">Customers</h1>
      <p className="mt-2 max-w-lg text-sm text-smoke">
        List everyone in `profiles`, with lifetime order value and a link into their order
        history. Promote a customer to admin by toggling `profiles.role` — protected by the
        `is_admin()` RLS policy in supabase/schema.sql.
      </p>
    </div>
  );
}
