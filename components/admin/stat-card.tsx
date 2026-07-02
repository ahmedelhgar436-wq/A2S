import type { LucideIcon } from "lucide-react";

export function StatCard({
  label, value, delta, icon: Icon,
}: { label: string; value: string; delta?: string; icon: LucideIcon }) {
  return (
    <div className="border border-line p-6">
      <div className="mb-4 flex items-center justify-between">
        <span className="eyebrow">{label}</span>
        <Icon size={16} className="text-smoke" />
      </div>
      <p className="font-display text-3xl">{value}</p>
      {delta && <p className="mt-1 text-xs text-smoke">{delta}</p>}
    </div>
  );
}
