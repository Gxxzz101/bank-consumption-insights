import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "default" | "vip" | "success" | "warning" | "danger" | "info";
  className?: string;
};

const variants = {
  default: "bg-[#f5f7fa] text-[#718ebf]",
  vip: "bg-[#fff5d9] text-[#d4a017]",
  success: "bg-[#e7f7f2] text-[#16a34a]",
  warning: "bg-[#fff7e6] text-[#d97706]",
  danger: "bg-[#fee2e2] text-[#dc2626]",
  info: "bg-[#eff6ff] text-[#2d60ff]",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-md px-2 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
