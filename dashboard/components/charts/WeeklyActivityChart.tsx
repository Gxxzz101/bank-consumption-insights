"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { WeeklyActivityPoint } from "@/lib/types";

type Props = { data: WeeklyActivityPoint[] };

export function WeeklyActivityChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} barGap={4}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#718ebf", fontSize: 12 }} />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#718ebf", fontSize: 12 }}
          tickFormatter={(v) => `$${v}k`}
        />
        <Tooltip
          formatter={(value) => [`$${value}k`, ""]}
          contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb" }}
        />
        <Legend />
        <Bar dataKey="deposit" name="Deposit" fill="#2d60ff" radius={[6, 6, 0, 0]} />
        <Bar dataKey="withdraw" name="Withdraw" fill="#16dbcc" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
