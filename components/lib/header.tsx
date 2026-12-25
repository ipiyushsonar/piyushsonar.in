import { cn } from "../../lib/cn";

interface HeaderProps {
  as?: "h2" | "h3";
  className?: string;
  id?: string;
  title: string;
}

export default function Header({
  as: Tag = "h2",
  className,
  id,
  title,
}: HeaderProps) {
  return (
    <Tag
      id={id}
      className={cn(
        Tag === "h2"
          ? "mb-6 text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase"
          : "text-xl font-semibold tracking-tight text-white",
        className,
      )}
    >
      {title}
    </Tag>
  );
}
