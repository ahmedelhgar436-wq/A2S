"use client";

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const data = [
  { day: "Mon", revenue: 2400 }, { day: "Tue", revenue: 1980 }, { day: "Wed", revenue: 3200 },
  { day: "Thu", revenue: 2780 }, { day: "Fri", revenue: 4100 }, { day: "Sat", revenue: 5300 },
  { day: "Sun", revenue: 4600 },
];

export function SalesChart() {
  return (
    <div className="border border-line p-6">
      <h3 className="eyebrow mb-6">Revenue — Last 7 Days</h3>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="currentColor" stopOpacity={0.25} />
              <stop offset="95%" stopColor="currentColor" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--line))" />
          <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis tickLine={false} axisLine={false} fontSize={12} tickFormatter={(v) => `$${v}`} />
          <Tooltip
            contentStyle={{ borderRadius: 0, border: "1px solid hsl(var(--line))", fontSize: 13 }}
            formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]}
          />
          <Area type="monotone" dataKey="revenue" stroke="currentColor" fill="url(#rev)" strokeWidth={2} className="text-ink" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
