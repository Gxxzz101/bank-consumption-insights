import type { RfmClusterSummary as Cluster } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";

type Props = {
  clusters: Cluster[];
};

const tagVariant = {
  "High Value": "warning",
  Stable: "info",
  "Needs Attention": "danger",
} as const;

export function RfmClusterSummary({ clusters }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {clusters.map((cluster) => (
        <div
          key={cluster.id}
          className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0px_4px_20px_rgba(0,0,0,0.04)]"
          style={{ borderTopWidth: 3, borderTopColor: cluster.color }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="text-lg font-semibold text-[#343c6a]">
                {cluster.name}
              </h4>
              <p className="mt-0.5 text-2xl font-bold text-[#343c6a]">
                {cluster.count}
                <span className="ml-1 text-sm font-normal text-[#718ebf]">
                  customers
                </span>
              </p>
            </div>
            <Badge
              variant={
                tagVariant[cluster.tag as keyof typeof tagVariant] ?? "default"
              }
            >
              {cluster.tag}
            </Badge>
          </div>

          <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-[#f5f7fa] pt-4">
            <div>
              <dt className="text-xs text-[#718ebf]">Avg Recency</dt>
              <dd className="mt-0.5 text-sm font-semibold text-[#343c6a]">
                {cluster.avgRecency.toFixed(1)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#718ebf]">Avg Frequency</dt>
              <dd className="mt-0.5 text-sm font-semibold text-[#343c6a]">
                {cluster.avgFrequency.toFixed(1)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#718ebf]">Avg Monetary</dt>
              <dd className="mt-0.5 text-sm font-semibold text-[#343c6a]">
                {cluster.avgMonetary.toFixed(1)}
              </dd>
            </div>
          </dl>
        </div>
      ))}
    </div>
  );
}
