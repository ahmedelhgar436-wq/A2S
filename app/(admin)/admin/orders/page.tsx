export default function AdminOrdersPage() {
  return (
    <div className="p-8">
      <h1 className="font-display text-3xl">Orders</h1>
      <p className="mt-2 max-w-lg text-sm text-smoke">
        Manage order status, tracking numbers, and fulfillment here. This screen follows the
        same table + dialog pattern as Products (see app/(admin)/admin/products/page.tsx):
        list orders from `orders`/`order_items`, open a dialog to update `status` and
        `tracking_number`, which triggers the order-confirmation and shipping-update emails.
      </p>
    </div>
  );
}
