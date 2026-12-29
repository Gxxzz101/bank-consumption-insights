"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/navigation";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-30 flex h-screen w-64 flex-col border-r border-[#e5e7eb] bg-white">
      <div className="border-b border-[#e5e7eb] px-6 py-6">
        <h1 className="text-2xl font-bold text-[#343c6a]">BankDash · Demo</h1>
      </div>
      <nav className="flex flex-1 flex-col gap-2 px-4 pt-8">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "relative flex h-12 items-center gap-3 rounded-[10px] pl-6 text-base font-medium transition-colors",
                active
                  ? "bg-[#eff6ff] text-[#2d60ff]"
                  : "text-[#6a7282] hover:bg-[#f5f7fa]",
              )}
            >
              {active && (
                <span className="absolute left-0 top-0 h-12 w-1 rounded-r-full bg-[#2d60ff]" />
              )}
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
