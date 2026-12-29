import { Info } from "lucide-react";
import { RfmKMeansChart } from "@/components/charts/RfmKMeansChart";
import { SegmentDonutChart } from "@/components/charts/SegmentDonutChart";
import { RfmClusterSummary } from "@/components/segmentation/RfmClusterSummary";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StatCard } from "@/components/ui/StatCard";
import { services } from "@/lib/services";
import { cn } from "@/lib/utils";

const riskVariant = {
  Low: "success",
  Medium: "warning",
  High: "danger",
} as const;

export default async function SegmentationPage() {
  const data = services.segmentation();

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <Card title="RFM K-Means Cluster Analysis">
        <RfmKMeansChart data={data.rfm} />
      </Card>

      <RfmClusterSummary clusters={data.rfm.clusters} />

      <div className="flex gap-3 rounded-xl border border-[#e5e7eb] bg-white p-4 text-sm text-[#718ebf]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2d60ff]" />
        <p>
          <span className="font-medium text-[#343c6a]">Algorithm: </span>
          K-Means Clustering with k={data.rfm.k}. An unsupervised machine
          learning algorithm applied to RFM scores to automatically group
          customers into distinct segments based on purchasing behavior patterns.
          The interactive 3D visualization allows rotation to explore cluster
          separation across Recency, Frequency, and Monetary dimensions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card title="Segment Distribution" className="xl:col-span-1">
          <SegmentDonutChart data={data.distribution} />
          <div className="mt-4 grid grid-cols-2 gap-2">
            {data.distribution.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-sm">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: d.color }}
                />
                <span className="text-[#718ebf]">{d.name}</span>
                <span className="font-medium text-[#343c6a]">{d.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Customer Segments" className="xl:col-span-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#e5e7eb] text-[#718ebf]">
                  <th className="pb-3 font-medium">Segment</th>
                  <th className="pb-3 font-medium">Customers</th>
                  <th className="pb-3 font-medium">Avg Balance</th>
                  <th className="pb-3 font-medium">Growth</th>
                  <th className="pb-3 font-medium">Risk</th>
                </tr>
              </thead>
              <tbody>
                {data.segments.map((row) => (
                  <tr key={row.id} className="border-b border-[#f5f7fa]">
                    <td className="py-4 font-medium text-[#343c6a]">{row.name}</td>
                    <td className="py-4 text-[#718ebf]">
                      {row.customers.toLocaleString()}
                    </td>
                    <td className="py-4 text-[#343c6a]">{row.avgBalance}</td>
                    <td
                      className={cn(
                        "py-4 font-medium",
                        row.growth.startsWith("+")
                          ? "text-[#16a34a]"
                          : "text-[#dc2626]",
                      )}
                    >
                      {row.growth}
                    </td>
                    <td className="py-4">
                      <Badge variant={riskVariant[row.risk]}>{row.risk}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
