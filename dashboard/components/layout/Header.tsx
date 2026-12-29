"use client";

import { Bell, Search, Settings } from "lucide-react";
import { usePathname } from "next/navigation";
import { Avatar } from "@/components/ui/Avatar";
import { pageMeta } from "@/lib/navigation";

export function Header() {
  const pathname = usePathname();
  const meta = pageMeta[pathname] ?? pageMeta["/overview"];

  return (
    <header className="sticky top-0 z-20 border-b border-[#e5e7eb] bg-[#f5f7fa]/95 px-8 py-4 backdrop-blur">
      <div className="flex items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-[#343c6a]">{meta.title}</h2>
          <p className="text-sm text-[#718ebf]">{meta.subtitle}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#718ebf]" />
            <input
              type="search"
              placeholder="Search for something..."
              className="h-11 w-72 rounded-xl border border-transparent bg-white pl-12 pr-4 text-sm text-[#343c6a] outline-none placeholder:text-[#718ebf] focus:border-[#2d60ff]/20"
            />
          </div>
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#718ebf] shadow-sm hover:bg-[#f5f7fa]"
            aria-label="Settings"
          >
            <Settings className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#718ebf] shadow-sm hover:bg-[#f5f7fa]"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-[#ff4b4b]" />
          </button>
          <Avatar name="Demo Analyst G" src="" />
        </div>
      </div>
    </header>
  );
}
