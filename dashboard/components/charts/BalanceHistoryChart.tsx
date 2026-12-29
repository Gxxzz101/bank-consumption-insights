"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { BalanceHistoryPoint } from "@/lib/types";

type Props = { data: BalanceHistoryPoint[] };

export function BalanceHistoryChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#2d60ff" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#2d60ff" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#718ebf", fontSize: 12 }} />
        <YAxis axisLine={false} tickLine={false} tick={{ fill: "#718ebf", fontSize: 12 }} />
        <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb" }} />
        <Area
          type="monotone"
          dataKey="balance"
          stroke="#2d60ff"
          strokeWidth={3}
          fill="url(#balanceGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
