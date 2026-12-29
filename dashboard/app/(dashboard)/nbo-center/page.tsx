import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StatCard } from "@/components/ui/StatCard";
import { services } from "@/lib/services";

const statusVariant = {
  Pending: "warning",
  Active: "info",
  Completed: "success",
} as const;

export default async function NboCenterPage() {
  const data = services.nbo();

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card title="Top Products" className="xl:col-span-1">
          <ul className="space-y-4">
            {data.topProducts.map((product, i) => (
              <li key={product.name} className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eff6ff] text-sm font-bold text-[#2d60ff]">
                  {i + 1}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#343c6a]">
                    {product.name}
                  </p>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#f5f7fa]">
                    <div
                      className="h-full rounded-full bg-[#2d60ff]"
                      style={{
                        width: `${(product.count / data.topProducts[0].count) * 100}%`,
                      }}
                    />
                  </div>
                </div>
                <span className="text-sm font-semibold text-[#718ebf]">
                  {product.count}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Next Best Offers" className="xl:col-span-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#e5e7eb] text-[#718ebf]">
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Product</th>
                  <th className="pb-3 font-medium">Propensity</th>
                  <th className="pb-3 font-medium">Expected Value</th>
                  <th className="pb-3 font-medium">Channel</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.offers.map((offer) => (
                  <tr key={offer.id} className="border-b border-[#f5f7fa]">
                    <td className="py-4 font-medium text-[#343c6a]">
                      {offer.customer}
                    </td>
                    <td className="py-4 text-[#718ebf]">{offer.product}</td>
                    <td className="py-4 font-semibold text-[#2d60ff]">
                      {offer.propensity}%
                    </td>
                    <td className="py-4 text-[#343c6a]">{offer.expectedValue}</td>
                    <td className="py-4 text-[#718ebf]">{offer.channel}</td>
                    <td className="py-4">
                      <Badge variant={statusVariant[offer.status]}>
                        {offer.status}
                      </Badge>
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
