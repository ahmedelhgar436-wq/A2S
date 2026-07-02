"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FILTER_GROUPS = [
  { title: "Category", options: ["Tops", "Bottoms", "Outerwear", "Accessories"] },
  { title: "Size", options: ["XS", "S", "M", "L", "XL"] },
  { title: "Color", options: ["Black", "Bone", "Graphite"] },
  { title: "Availability", options: ["In Stock", "Sale"] },
];

function FilterGroup({ title, options }: { title: string; options: string[] }) {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (opt: string) =>
    setSelected((s) => (s.includes(opt) ? s.filter((o) => o !== opt) : [...s, opt]));

  return (
    <div className="hairline py-5">
      <button className="flex w-full items-center justify-between" onClick={() => setOpen((o) => !o)}>
        <span className="eyebrow">{title}</span>
        <ChevronDown size={14} className={cn("transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="mt-4 flex flex-col gap-2">
          {options.map((opt) => (
            <label key={opt} className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={selected.includes(opt)}
                onChange={() => toggle(opt)}
                className="h-3.5 w-3.5 accent-ink"
              />
              {opt}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

export function ShopFilters() {
  return (
    <aside className="w-full md:w-56 md:shrink-0">
      <h3 className="eyebrow mb-2">Filter</h3>
      {FILTER_GROUPS.map((g) => (
        <FilterGroup key={g.title} {...g} />
      ))}
    </aside>
  );
}
