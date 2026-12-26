import type React from "react";
import { cn } from "../../lib/cn";

interface ParagraphProps {
  children: React.ReactNode;
  className?: string;
}

export default function Paragraph({ children, className }: ParagraphProps) {
  return (
    <p className={cn("text-base leading-relaxed text-slate-300", className)}>
      {children}
    </p>
  );
}
