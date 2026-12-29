import { Card } from "@/components/ui/Card";
import type { Customer } from "@/lib/types";

type Props = { customer: Customer };

export function CustomerInsightsPanel({ customer }: Props) {
  return (
    <div className="space-y-6 border-l border-[#e5e7eb] bg-white p-6">
      <Card title="AI Insights">
        <ul className="space-y-3">
          {customer.insights?.map((insight) => (
            <li
              key={insight}
              className="rounded-lg bg-[#eff6ff] px-4 py-3 text-sm text-[#343c6a]"
            >
              {insight}
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Risk Profile">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#718ebf]">Risk Score</span>
          <span className="text-lg font-bold text-[#343c6a]">
            {customer.riskScore}
          </span>
        </div>
        <p className="mt-2 text-xs text-[#718ebf]">
          Member since {customer.joinDate}
        </p>
      </Card>

      <Card title="Recommended Actions">
        <ul className="space-y-2 text-sm text-[#718ebf]">
          <li className="rounded-lg border border-[#e5e7eb] p-3">
            Schedule quarterly review
          </li>
          <li className="rounded-lg border border-[#e5e7eb] p-3">
            Offer premium credit upgrade
          </li>
          <li className="rounded-lg border border-[#e5e7eb] p-3">
            Cross-sell investment products
          </li>
        </ul>
      </Card>
    </div>
  );
}
