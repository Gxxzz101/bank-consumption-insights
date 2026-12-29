"use client";

import { useState } from "react";
import { CustomerDetailsPanel } from "@/components/customers/CustomerDetailsPanel";
import { CustomerDirectory } from "@/components/customers/CustomerDirectory";
import { CustomerInsightsPanel } from "@/components/customers/CustomerInsightsPanel";
import type { Customer } from "@/lib/types";

type Props = { customers: Customer[] };

export function CustomerDetailsView({ customers }: Props) {
  const [selectedId, setSelectedId] = useState(customers[0]?.id ?? "");
  const selected =
    customers.find((c) => c.id === selectedId) ?? customers[0];

  if (!selected) return null;

  return (
    <div className="-mx-8 -mt-8 flex min-h-[calc(100vh-89px)] overflow-hidden rounded-none bg-white shadow-sm">
      <div className="w-80 shrink-0">
        <CustomerDirectory
          customers={customers}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>
      <div className="flex-1 overflow-y-auto bg-[#f5f7fa]">
        <CustomerDetailsPanel customer={selected} />
      </div>
      <div className="hidden w-80 shrink-0 xl:block">
        <CustomerInsightsPanel customer={selected} />
      </div>
    </div>
  );
}
