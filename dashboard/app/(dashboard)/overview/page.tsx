import Link from "next/link";
import { BalanceHistoryChart } from "@/components/charts/BalanceHistoryChart";
import { ExpenseDonutChart } from "@/components/charts/ExpenseDonutChart";
import { WeeklyActivityChart } from "@/components/charts/WeeklyActivityChart";
import { MyCards } from "@/components/overview/MyCards";
import { QuickTransfer } from "@/components/overview/QuickTransfer";
import { RecentTransactions } from "@/components/overview/RecentTransactions";
import { Card } from "@/components/ui/Card";
import { services } from "@/lib/services";

export default async function OverviewPage() {
  const data = services.overview();

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <Card
        title="My Cards"
        action={
          <Link href="#" className="text-sm font-medium text-[#2d60ff]">
            See All
          </Link>
        }
      >
        <MyCards cards={data.cards} />
      </Card>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card title="Recent Transaction" className="xl:col-span-1">
          <RecentTransactions transactions={data.transactions} />
        </Card>
        <Card title="Weekly Activity" className="xl:col-span-2">
          <WeeklyActivityChart data={data.weeklyActivity} />
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card title="Expense Statistics">
          <ExpenseDonutChart data={data.expenseStats} />
        </Card>
        <Card title="Quick Transfer">
          <QuickTransfer contacts={data.transferContacts} />
        </Card>
      </div>

      <Card title="Balance History">
        <BalanceHistoryChart data={data.balanceHistory} />
      </Card>
    </div>
  );
}
