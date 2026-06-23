import { cn } from "@/lib/utils";
import Badge from "@/components/ui/Badge";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

/**
 * Reusable dark hero banner for all inner pages (Portfolio, About, Blog, etc.)
 * Only the Homepage uses a custom full-height hero built in Phase 3.
 */
export default function PageHeader({
  eyebrow,
  title,
  description,
  className,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        "bg-neutral-900 text-white py-24 md:py-32",
        className
      )}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center text-center gap-5">
        {eyebrow && <Badge variant="orange">{eyebrow}</Badge>}
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight max-w-3xl text-white">
          {title}
        </h1>
        {description && (
          <p className="text-neutral-200 text-base sm:text-lg max-w-2xl leading-relaxed">
            {description}
          </p>
        )}

        {/* Decorative orange underline accent */}
        <div className="w-12 h-1 rounded-full bg-primary mt-2" />
      </div>
    </section>
  );
}
