import type { Metadata } from "next";

export const metadata: Metadata = { title: "Size Guide" };

const ROWS = [
  { size: "XS", chest: "34-36\"", waist: "27-29\"" },
  { size: "S", chest: "36-38\"", waist: "29-31\"" },
  { size: "M", chest: "38-40\"", waist: "31-33\"" },
  { size: "L", chest: "40-42\"", waist: "33-35\"" },
  { size: "XL", chest: "42-44\"", waist: "35-37\"" },
];

export default function SizeGuidePage() {
  return (
    <div className="container max-w-2xl py-20">
      <h1 className="mb-10 font-display text-4xl italic">Size Guide</h1>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-left text-smoke">
            <th className="py-3 font-normal">Size</th>
            <th className="py-3 font-normal">Chest</th>
            <th className="py-3 font-normal">Waist</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.size} className="border-b border-line">
              <td className="py-3">{r.size}</td>
              <td className="py-3">{r.chest}</td>
              <td className="py-3">{r.waist}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-6 text-xs text-smoke">Measurements in inches. Managed from Admin → Settings → Size Guide.</p>
    </div>
  );
}
