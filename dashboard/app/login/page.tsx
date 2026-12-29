"use client";

import { AlertCircle, LogOut, Mail, Lock, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("analyst@example.invalid");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/overview");
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f5f7fa] p-6">
      <div className="pointer-events-none absolute right-20 top-20 h-96 w-96 rounded-full bg-[#2d60ff]/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 left-20 h-96 w-96 rounded-full bg-[#16dbcc]/5 blur-3xl" />

      <div className="relative w-full max-w-[480px]">
        <Link
          href="/overview"
          className="absolute -top-14 right-0 flex items-center gap-2 text-sm font-medium text-[#718ebf] hover:text-[#343c6a]"
        >
          <LogOut className="h-4 w-4" />
          Exit
        </Link>

        <div className="rounded-[25px] bg-white p-10 shadow-[0px_10px_30px_rgba(0,0,0,0.08)]">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-b from-[#2d60ff] to-[#1e4fd9] shadow-lg">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-[#343c6a]">BankDash</h1>
            <p className="mt-1 text-sm text-[#718ebf]">
              Banking Intelligence Platform
            </p>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-[#343c6a]">Welcome Back</h2>
            <p className="mt-1 text-sm text-[#718ebf]">
              Sign in to access your banking intelligence dashboard
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#343c6a]">
                Email Address
              </label>
              <Input
                readOnly type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail className="h-5 w-5" />}
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[#343c6a]">
                Password
              </label>
              <Input
                disabled type="password"
                placeholder="No credentials required"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<Lock className="h-5 w-5" />}
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-[#718ebf]">
                <input type="checkbox" className="rounded" />
                Remember me
              </label>
              <button type="button" className="font-medium text-[#2d60ff]">
                Forgot password?
              </button>
            </div>
            <Button type="submit" fullWidth className="h-[52px]">
              Open demo
            </Button>
          </form>

          <div className="mt-6 flex gap-3 rounded-[14px] bg-[#f5f7fa] p-4">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#2d60ff]" />
            <div>
              <p className="text-xs font-semibold text-[#343c6a]">Local prototype</p>
              <p className="mt-1 text-xs leading-relaxed text-[#718ebf]">
                Synthetic data only. Never enter personal information.
              </p>
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-[#718ebf]">
            No real accounts or payments
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-[#718ebf]">
          © 2026 BankDash Analytics. All rights reserved.
        </p>
      </div>
    </div>
  );
}
