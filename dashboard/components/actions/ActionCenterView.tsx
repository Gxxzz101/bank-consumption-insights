"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import type { ActionItem, SegmentStat } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  stats: SegmentStat[];
  actions: ActionItem[];
};

const tabs = ["All", "Open", "In Progress", "Completed"] as const;
type Tab = (typeof tabs)[number];

const priorityVariant = {
  High: "danger",
  Medium: "warning",
  Low: "info",
} as const;

const statusVariant = {
  Open: "warning",
  "In Progress": "info",
  Completed: "success",
} as const;

export function ActionCenterView({ stats, actions }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("All");

  const filtered = useMemo(() => {
    if (activeTab === "All") return actions;
    return actions.filter((a) => a.status === activeTab);
  }, [actions, activeTab]);

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <Card>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-[#343c6a]">Action Center</h3>
          <div className="flex gap-2 rounded-xl bg-[#f5f7fa] p-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  activeTab === tab
                    ? "bg-white text-[#2d60ff] shadow-sm"
                    : "text-[#718ebf] hover:text-[#343c6a]",
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#e5e7eb] text-[#718ebf]">
                <th className="pb-3 font-medium">Action</th>
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Type</th>
                <th className="pb-3 font-medium">Priority</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Due Date</th>
                <th className="pb-3 font-medium">Assignee</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((action) => (
                <tr key={action.id} className="border-b border-[#f5f7fa]">
                  <td className="py-4 font-medium text-[#343c6a]">
                    {action.title}
                  </td>
                  <td className="py-4 text-[#718ebf]">{action.customer}</td>
                  <td className="py-4 text-[#718ebf]">{action.type}</td>
                  <td className="py-4">
                    <Badge variant={priorityVariant[action.priority]}>
                      {action.priority}
                    </Badge>
                  </td>
                  <td className="py-4">
                    <Badge variant={statusVariant[action.status]}>
                      {action.status}
                    </Badge>
                  </td>
                  <td className="py-4 text-[#718ebf]">{action.dueDate}</td>
                  <td className="py-4 text-[#343c6a]">{action.assignee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
