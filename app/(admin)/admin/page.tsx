import { DollarSign, ShoppingBag, Users, PackageX } from "lucide-react";
import { StatCard } from "@/components/admin/stat-card";
import { SalesChart } from "@/components/admin/sales-chart";
import { products } from "@/lib/mock-data";

export default function AdminOverviewPage() {
  const lowStock = products.flatMap((p) => p.variants).filter((v) => v.stock > 0 && v.stock <= 5);

  return (
    <div className="p-8">
      <div className="mb-8 flex h-12 items-center justify-between">
        <h1 className="font-display text-3xl">Overview</h1>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Revenue (30d)" value="$24,680" delta="+12.4% vs last period" icon={DollarSign} />
        <StatCard label="Orders (30d)" value="312" delta="+8 today" icon={ShoppingBag} />
        <StatCard label="New Customers" value="87" delta="+3 today" icon={Users} />
        <StatCard label="Low Stock SKUs" value={String(lowStock.length)} delta="Needs attention" icon={PackageX} />
      </div>

      <SalesChart />

      <div className="mt-8 border border-line">
        <h3 className="eyebrow border-b border-line p-6">Low Stock Alerts</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-smoke">
              <th className="p-4 font-normal">SKU</th>
              <th className="p-4 font-normal">Size</th>
              <th className="p-4 font-normal">Color</th>
              <th className="p-4 font-normal">Stock</th>
            </tr>
          </thead>
          <tbody>
            {lowStock.map((v) => (
              <tr key={v.id} className="border-b border-line last:border-0">
                <td className="p-4">{v.sku}</td>
                <td className="p-4">{v.size}</td>
                <td className="p-4">{v.color}</td>
                <td className="p-4 text-ink">{v.stock} left</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
