import { cn } from "@/lib/utils";
import Badge from "./Badge";

type Align = "left" | "center" | "right";

interface SectionHeadingProps {
  /** Small badge/label above the heading */
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: Align;
  /** Use h1 only on the page hero — all other sections use h2 */
  as?: "h1" | "h2";
  className?: string;
  /** Max width for the subheading text — default is "max-w-2xl" */
  subheadingWidth?: string;
  /** Set to "dark" when component is rendered on dark backgrounds (black/navy) */
  theme?: "light" | "dark";
}

const alignStyles: Record<Align, string> = {
  left: "items-start text-left",
  center: "items-center text-center",
  right: "items-end text-right",
};

export default function SectionHeading({
  eyebrow,
  heading,
  subheading,
  align = "center",
  as: Tag = "h2",
  className,
  subheadingWidth = "max-w-2xl",
  theme = "light",
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div className={cn("flex flex-col gap-4", alignStyles[align], className)}>
      {eyebrow && <Badge variant="orange">{eyebrow}</Badge>}

      <Tag
        className={cn(
          "font-bold tracking-tight",
          isDark ? "text-white" : "text-neutral-900",
          Tag === "h1"
            ? "text-4xl sm:text-5xl lg:text-6xl"
            : "text-3xl sm:text-4xl"
        )}
      >
        {heading}
      </Tag>

      {subheading && (
        <p
          className={cn(
            isDark ? "text-white/70" : "text-neutral-500",
            "text-base sm:text-lg leading-relaxed",
            subheadingWidth
          )}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}

