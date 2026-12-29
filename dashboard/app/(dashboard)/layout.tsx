import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <Sidebar />
      <div className="ml-64 min-h-screen">
        <Header />
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
