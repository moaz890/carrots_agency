import { cn } from "@/lib/utils";

type BadgeVariant = "orange" | "dark" | "light" | "outline";

const variantStyles: Record<BadgeVariant, string> = {
  orange: "bg-primary/10 text-primary border-primary/20",
  dark: "bg-neutral-900 text-white border-neutral-800",
  light: "bg-neutral-100 text-neutral-700 border-neutral-200",
  outline: "bg-transparent text-neutral-700 border-neutral-300",
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export default function Badge({
  children,
  variant = "light",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
