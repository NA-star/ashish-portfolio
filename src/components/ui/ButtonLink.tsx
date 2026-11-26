import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";

type Variant = "primary" | "outline";
type Size = "sm" | "md";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon";

const variants: Record<Variant, string> = {
  primary: "bg-neon text-ink hover:shadow-[0_0_28px_rgba(182,243,107,0.45)]",
  outline: "border border-fg/60 text-fg hover:border-neon hover:text-neon",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm sm:text-base",
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  href,
  ...props
}: ButtonLinkProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const isInternal = typeof href === "string" && href.startsWith("/") && !props.download;

  if (isInternal) {
    return <Link href={href} className={classes} {...props} />;
  }

  return <a href={href} className={classes} {...props} />;
}