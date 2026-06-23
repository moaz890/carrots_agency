import { cn } from "@/lib/utils";

interface DividerProps {
  className?: string;
  /** Decorative orange accent dot in the center */
  accent?: boolean;
}

export default function Divider({ className, accent = false }: DividerProps) {
  if (accent) {
    return (
      <div className={cn("flex items-center gap-4", className)}>
        <div className="flex-1 h-px bg-neutral-200" />
        <div className="w-2 h-2 rounded-full bg-primary" />
        <div className="flex-1 h-px bg-neutral-200" />
      </div>
    );
  }

  return <hr className={cn("border-0 h-px bg-neutral-200", className)} />;
}
