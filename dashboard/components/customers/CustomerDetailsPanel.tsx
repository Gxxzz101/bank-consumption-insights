import { Mail, MapPin, Phone } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { Customer } from "@/lib/types";

type Props = { customer: Customer };

export function CustomerDetailsPanel({ customer }: Props) {
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-start gap-4">
        <Avatar name={customer.name} src={customer.avatar} size="lg" />
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-[#343c6a]">{customer.name}</h3>
            {customer.isVip && <Badge variant="vip">VIP</Badge>}
          </div>
          <p className="text-sm text-[#718ebf]">{customer.code}</p>
          <div className="mt-2 flex gap-2">
            <Badge variant="info">{customer.tier}</Badge>
            <Badge variant="default">{customer.segment}</Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="!p-4">
          <p className="text-xs text-[#718ebf]">Balance</p>
          <p className="text-xl font-bold text-[#343c6a]">{customer.balance}</p>
        </Card>
        <Card className="!p-4">
          <p className="text-xs text-[#718ebf]">Lifetime Value</p>
          <p className="text-xl font-bold text-[#343c6a]">
            {customer.lifetimeValue}
          </p>
        </Card>
      </div>

      <Card title="Contact Information">
        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-3 text-[#718ebf]">
            <Mail className="h-4 w-4" />
            {customer.email}
          </li>
          <li className="flex items-center gap-3 text-[#718ebf]">
            <Phone className="h-4 w-4" />
            {customer.phone}
          </li>
          <li className="flex items-center gap-3 text-[#718ebf]">
            <MapPin className="h-4 w-4" />
            {customer.location}
          </li>
        </ul>
      </Card>

      {customer.recentActivity && (
        <Card title="Recent Activity">
          <ul className="space-y-3">
            {customer.recentActivity.map((activity) => (
              <li
                key={activity.label + activity.date}
                className="flex items-center justify-between text-sm"
              >
                <div>
                  <p className="font-medium text-[#343c6a]">{activity.label}</p>
                  <p className="text-xs text-[#718ebf]">{activity.date}</p>
                </div>
                <span className="font-semibold text-[#2d60ff]">
                  {activity.amount}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
