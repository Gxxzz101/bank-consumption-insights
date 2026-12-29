import { cn } from "@/lib/utils";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  icon?: React.ReactNode;
};

export function Input({ className, icon, ...props }: InputProps) {
  return (
    <div className="relative">
      {icon && (
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#718ebf]">
          {icon}
        </span>
      )}
      <input
        className={cn(
          "h-[50px] w-full rounded-[14px] border border-transparent bg-[#f5f7fa] px-4 text-sm text-[#343c6a] outline-none placeholder:text-[#718ebf]/50 focus:border-[#2d60ff]/30",
          icon && "pl-12",
          className,
        )}
        {...props}
      />
    </div>
  );
}
