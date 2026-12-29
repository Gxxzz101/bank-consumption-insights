"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import type { TransferContact } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = { contacts: TransferContact[] };

export function QuickTransfer({ contacts }: Props) {
  const [selected, setSelected] = useState(contacts[0]?.id);
  const [amount, setAmount] = useState("525.50");

  return (
    <div>
      <div className="mb-6 flex justify-center gap-8">
        {contacts.map((contact) => (
          <button
            key={contact.id}
            type="button"
            onClick={() => setSelected(contact.id)}
            className="flex flex-col items-center gap-2"
          >
            <Avatar
              name={contact.name}
              src={contact.avatar}
              size="lg"
              className={cn(
                "ring-4 ring-transparent transition-all",
                selected === contact.id && "ring-[#2d60ff]",
              )}
            />
            <div className="text-center">
              <p className="text-sm font-medium text-[#232323]">{contact.name}</p>
              <p className="text-xs text-[#718ebf]">{contact.role}</p>
            </div>
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <label className="mb-2 block text-xs text-[#718ebf]">Write Amount</label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="h-12 w-full rounded-xl border border-[#e5e7eb] bg-[#f5f7fa] px-4 text-[#343c6a] outline-none focus:border-[#2d60ff]/30"
          />
        </div>
        <Button className="mt-5 h-12 gap-2 px-6">
          Send <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
