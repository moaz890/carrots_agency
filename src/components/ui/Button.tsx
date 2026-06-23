"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "ghost-white";
type Size = "sm" | "md" | "lg";

/*
 * IMPORTANT: Keep these as separate const strings, NOT inside a Record<string, string>.
 * TailwindCSS v4 statically scans for class names and will miss classes that are
 * only reachable via dynamic key lookup in a Record object.
 */
const primaryStyles =
  "bg-primary text-white hover:bg-orange-600 active:scale-[0.97] shadow-sm hover:shadow-md";
const secondaryStyles =
  "bg-neutral-900 text-white hover:bg-neutral-800 active:scale-[0.97]";
const ghostStyles =
  "bg-transparent text-primary border border-primary hover:bg-primary hover:text-white active:scale-[0.97]";
/** Black background with white text & border on idle. White background with black text on hover. */
const ghostWhiteStyles =
  "bg-black text-white border border-white hover:bg-white hover:text-black active:scale-[0.97]";



const sizeStyles: Record<Size, string> = {
  sm: "text-sm px-4 py-2 gap-1.5",
  md: "text-sm px-6 py-3 gap-2",
  lg: "text-base px-8 py-4 gap-2",
};

const baseStyles =
  "inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none";

function getVariantStyles(variant: Variant): string {
  if (variant === "primary") return primaryStyles;
  if (variant === "secondary") return secondaryStyles;
  if (variant === "ghost-white") return ghostWhiteStyles;
  return ghostStyles;
}

interface ButtonProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Renders a Next.js Link when provided */
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  target?: string;
  rel?: string;
  "aria-label"?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  href,
  onClick,
  type = "button",
  disabled,
  target,
  rel,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = cn(baseStyles, getVariantStyles(variant), sizeStyles[size], className);

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
