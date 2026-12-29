import { cn } from "@/lib/utils";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  title?: string;
  action?: React.ReactNode;
};

export function Card({ children, className, title, action }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white p-6 shadow-[0px_4px_20px_rgba(0,0,0,0.04)]",
        className,
      )}
    >
      {(title || action) && (
        <div className="mb-5 flex items-center justify-between">
          {title ? (
            <h3 className="text-lg font-semibold text-[#343c6a]">{title}</h3>
          ) : (
            <span />
          )}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}
