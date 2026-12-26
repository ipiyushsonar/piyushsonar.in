import type React from "react";
import { cn } from "../lib/cn";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-3xl px-6 sm:px-8", className)}>
      {children}
    </div>
  );
}
