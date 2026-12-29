"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { ExpenseCategory } from "@/lib/types";

type Props = { data: ExpenseCategory[] };

export function ExpenseDonutChart({ data }: Props) {
  return (
    <div className="flex items-center gap-6">
      <ResponsiveContainer width={180} height={180}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={2}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => [`${value}%`, ""]} />
        </PieChart>
      </ResponsiveContainer>
      <ul className="flex flex-col gap-3">
        {data.map((item) => (
          <li key={item.name} className="flex items-center gap-2 text-sm">
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-[#718ebf]">{item.name}</span>
            <span className="font-semibold text-[#343c6a]">{item.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
