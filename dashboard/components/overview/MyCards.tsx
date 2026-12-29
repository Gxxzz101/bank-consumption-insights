import { Wifi } from "lucide-react";
import type { BankCard } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = { cards: BankCard[] };

export function MyCards({ cards }: Props) {
  return (
    <div className="flex gap-6 overflow-x-auto pb-2">
      {cards.map((card) => (
        <div
          key={card.id}
          className={cn(
            "relative min-w-[350px] overflow-hidden rounded-[25px] p-6 text-white",
            card.variant === "primary"
              ? "bg-gradient-to-br from-[#2d60ff] to-[#539bff]"
              : "bg-gradient-to-br from-[#343c6a] to-[#4a5280]",
          )}
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/5" />
          <div className="relative flex items-start justify-between">
            <div>
              <p className="text-sm text-white/70">Balance</p>
              <p className="text-2xl font-bold">
                ${card.balance.toLocaleString()}
              </p>
            </div>
            <Wifi className="h-8 w-8 text-white/80" />
          </div>
          <div className="relative mt-6 flex gap-10">
            <div>
              <p className="text-xs uppercase tracking-wide text-white/60">
                Card Holder
              </p>
              <p className="font-medium">{card.holder}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-white/60">
                Valid Thru
              </p>
              <p className="font-medium">{card.validThru}</p>
            </div>
          </div>
          <div className="relative mt-6 flex items-center justify-between">
            <p className="text-lg tracking-widest">{card.number}</p>
            <div className="flex -space-x-3">
              <div className="h-8 w-8 rounded-full bg-[#ff5f00]/90" />
              <div className="h-8 w-8 rounded-full bg-[#eb001b]/90" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
