"use client";

const OPTIONS = ["Newest", "Price: Low to High", "Price: High to Low", "Best Rated"];

export function SortSelect() {
  return (
    <select
      defaultValue="Newest"
      className="eyebrow border border-line bg-transparent px-3 py-2 focus:outline-none"
      aria-label="Sort products"
    >
      {OPTIONS.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}
