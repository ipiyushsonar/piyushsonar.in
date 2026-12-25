import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { cn } from "../../lib/cn";

interface LinkButtonProps {
  className?: string;
  external?: boolean;
  href: string;
  label: string;
  rel?: string;
  variant?: "primary" | "secondary";
}

export default function LinkButton({
  className,
  external = true,
  href,
  label,
  rel,
  variant = "secondary",
}: LinkButtonProps) {
  const computedRel = external
    ? rel
      ? `${rel} noopener noreferrer`
      : "noopener noreferrer"
    : rel;

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={computedRel}
      className={cn(
        "group inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400",
        variant === "primary"
          ? "border-amber-400/80 bg-amber-400 text-slate-950 hover:bg-amber-300"
          : "border-slate-700/80 bg-slate-800/70 text-slate-100 hover:border-amber-400/50 hover:bg-slate-800 hover:text-white",
        className,
      )}
    >
      <span>{label}</span>
      {external && (
        <>
          <ArrowTopRightOnSquareIcon
            aria-hidden="true"
            className="h-4 w-4 text-current opacity-70 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
          />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </a>
  );
}
