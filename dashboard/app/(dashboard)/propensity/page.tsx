import { TrendingDown, TrendingUp, Minus } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StatCard } from "@/components/ui/StatCard";
import { services } from "@/lib/services";

const priorityVariant = {
  High: "danger",
  Medium: "warning",
  Low: "info",
} as const;

export default async function PropensityPage() {
  const data = services.propensity();

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.summary.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card title="AI Recommendations" className="xl:col-span-1">
          <ul className="space-y-4">
            {data.recommendations.map((rec) => (
              <li
                key={rec.title}
                className="rounded-xl border border-[#e5e7eb] p-4"
              >
                <p className="font-semibold text-[#343c6a]">{rec.title}</p>
                <p className="mt-1 text-sm text-[#718ebf]">{rec.description}</p>
                <p className="mt-2 text-sm font-medium text-[#2d60ff]">
                  {rec.impact}
                </p>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Propensity Scores" className="xl:col-span-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#e5e7eb] text-[#718ebf]">
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Product</th>
                  <th className="pb-3 font-medium">Score</th>
                  <th className="pb-3 font-medium">Trend</th>
                  <th className="pb-3 font-medium">Priority</th>
                </tr>
              </thead>
              <tbody>
                {data.scores.map((row) => (
                  <tr key={row.id} className="border-b border-[#f5f7fa]">
                    <td className="py-4 font-medium text-[#343c6a]">
                      {row.customer}
                    </td>
                    <td className="py-4 text-[#718ebf]">{row.product}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-[#f5f7fa]">
                          <div
                            className="h-full rounded-full bg-[#2d60ff]"
                            style={{ width: `${row.score}%` }}
                          />
                        </div>
                        <span className="font-semibold text-[#343c6a]">
                          {row.score}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4">
                      {row.trend === "up" && (
                        <TrendingUp className="h-4 w-4 text-[#16a34a]" />
                      )}
                      {row.trend === "down" && (
                        <TrendingDown className="h-4 w-4 text-[#dc2626]" />
                      )}
                      {row.trend === "stable" && (
                        <Minus className="h-4 w-4 text-[#718ebf]" />
                      )}
                    </td>
                    <td className="py-4">
                      <Badge variant={priorityVariant[row.priority]}>
                        {row.priority}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Card title="Model Performance">
        <div className="flex items-center gap-6">
          <div className="text-center">
            <p className="text-5xl font-bold text-[#2d60ff]">
              {data.modelAccuracy}%
            </p>
            <p className="mt-2 text-sm text-[#718ebf]">Model Accuracy</p>
          </div>
          <div className="flex-1">
            <div className="h-4 overflow-hidden rounded-full bg-[#f5f7fa]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2d60ff] to-[#16dbcc]"
                style={{ width: `${data.modelAccuracy}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-[#718ebf]">
              AI model trained on 24,847 customer profiles with 94.2% prediction
              accuracy across 12 product categories.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
