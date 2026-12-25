import type React from "react";
import NextLink from "next/link";
import { cn } from "../../lib/cn";

interface LinkProps {
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  href: string;
  rel?: string;
  underline?: boolean;
}

export default function Link({
  children,
  className,
  external = false,
  href,
  rel,
  underline = true,
}: LinkProps) {
  const classes = cn(
    "text-amber-400 transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 rounded-sm",
    underline && "underline underline-offset-4 decoration-amber-400/50",
    className,
  );

  if (external) {
    const computedRel = rel
      ? `${rel} noopener noreferrer`
      : "noopener noreferrer";

    return (
      <a className={classes} href={href} target="_blank" rel={computedRel}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <NextLink className={classes} href={href} rel={rel}>
      {children}
    </NextLink>
  );
}
