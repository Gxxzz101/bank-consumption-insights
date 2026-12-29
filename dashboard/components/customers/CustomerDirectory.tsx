"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import type { Customer } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  customers: Customer[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function CustomerDirectory({
  customers,
  selectedId,
  onSelect,
}: Props) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      customers.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.code.toLowerCase().includes(query.toLowerCase()),
      ),
    [customers, query],
  );

  return (
    <div className="flex h-full flex-col border-r border-[#e5e7eb] bg-white">
      <div className="border-b border-[#e5e7eb] p-6">
        <h3 className="text-lg font-semibold text-[#343c6a]">
          Customer Directory
        </h3>
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718ebf]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customers..."
            className="h-9 w-full rounded-lg bg-[#f5f7fa] pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-[#2d60ff]/20"
          />
        </div>
      </div>
      <ul className="flex-1 overflow-y-auto">
        {filtered.map((customer) => (
          <li key={customer.id}>
            <button
              type="button"
              onClick={() => onSelect(customer.id)}
              className={cn(
                "flex w-full items-start gap-3 border-b border-[#f5f7fa] px-5 py-4 text-left transition-colors",
                selectedId === customer.id
                  ? "bg-[#eff6ff] border-l-4 border-l-[#2d60ff]"
                  : "hover:bg-[#f5f7fa]",
              )}
            >
              <Avatar name={customer.name} src={customer.avatar} size="md" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate font-medium text-[#343c6a]">
                    {customer.name}
                  </p>
                  {customer.isVip && <Badge variant="vip">VIP</Badge>}
                </div>
                <p className="text-xs text-[#718ebf]">{customer.code}</p>
                <div className="mt-1 flex items-center justify-between text-xs">
                  <span className="text-[#718ebf]">{customer.tier}</span>
                  <span className="font-medium text-[#343c6a]">
                    {customer.balance}
                  </span>
                </div>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
