import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import type { Transaction } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = { transactions: Transaction[] };

export function RecentTransactions({ transactions }: Props) {
  return (
    <ul className="flex flex-col gap-4">
      {transactions.map((tx) => (
        <li key={tx.id} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-full"
              style={{ backgroundColor: `${tx.iconColor}20` }}
            >
              {tx.amount < 0 ? (
                <ArrowUpRight className="h-5 w-5" style={{ color: tx.iconColor }} />
              ) : (
                <ArrowDownLeft className="h-5 w-5" style={{ color: tx.iconColor }} />
              )}
            </div>
            <div>
              <p className="font-medium text-[#232323]">{tx.title}</p>
              <p className="text-sm text-[#718ebf]">{tx.date}</p>
            </div>
          </div>
          <p
            className={cn(
              "font-semibold",
              tx.amount < 0 ? "text-[#ff4b4b]" : "text-[#41d4a8]",
            )}
          >
            {tx.amount < 0 ? "-" : "+"}${Math.abs(tx.amount).toLocaleString()}
          </p>
        </li>
      ))}
    </ul>
  );
}
