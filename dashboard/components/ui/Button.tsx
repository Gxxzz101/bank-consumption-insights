import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "outline";
  fullWidth?: boolean;
};

export function Button({
  className,
  variant = "primary",
  fullWidth,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-[14px] px-4 py-3 text-sm font-semibold transition-colors disabled:opacity-50",
        variant === "primary" &&
          "bg-[#2d60ff] text-white shadow-[0px_1px_1.5px_rgba(0,0,0,0.1)] hover:bg-[#1e4fd9]",
        variant === "ghost" && "text-[#718ebf] hover:bg-[#f5f7fa]",
        variant === "outline" &&
          "border border-[#e5e7eb] bg-white text-[#343c6a] hover:bg-[#f5f7fa]",
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
