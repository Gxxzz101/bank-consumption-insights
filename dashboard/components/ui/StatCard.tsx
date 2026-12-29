import { TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SegmentStat } from "@/lib/types";

export function StatCard({ label, value, change, trend }: SegmentStat) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0px_4px_20px_rgba(0,0,0,0.04)]">
      <p className="text-sm text-[#718ebf]">{label}</p>
      <p className="mt-2 text-2xl font-bold text-[#343c6a]">{value}</p>
      <div
        className={cn(
          "mt-2 flex items-center gap-1 text-xs font-medium",
          trend === "up" ? "text-[#16a34a]" : "text-[#dc2626]",
        )}
      >
        {trend === "up" ? (
          <TrendingUp className="h-3.5 w-3.5" />
        ) : (
          <TrendingDown className="h-3.5 w-3.5" />
        )}
        {change}
      </div>
    </div>
  );
}
