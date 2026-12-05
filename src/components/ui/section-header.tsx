import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  icon?: ReactNode;
  badge?: string;
  badge2?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  alignment?: "center" | "left";
  className?: string;
}

export const SectionHeader = ({
  badge,
  badge2,
  title,
  subtitle,
  alignment = "center",
  className,
}: SectionHeaderProps) => {
  return (
    <div
      className={cn(
        "flex flex-col pb-10 md:pb-12",
        alignment === "center"
          ? "items-center text-center mx-auto max-w-2xl"
          : "items-start text-left max-w-2xl",
        className
      )}
    >
      {(badge || badge2) && (
        <div
          className={cn(
            "flex flex-wrap items-center gap-2 mb-3",
            alignment === "center" ? "justify-center" : "justify-start"
          )}
        >
          {badge && (
            <span className="text-xs font-mono text-[#958e83] tracking-[0.02em]">
              {badge}
            </span>
          )}
          {badge && badge2 && (
            <span className="text-xs text-[#8a847a]" aria-hidden="true">
              /
            </span>
          )}
          {badge2 && (
            <span className="text-xs font-mono text-[#aaa398]">
              {badge2}
            </span>
          )}
        </div>
      )}
      <h2 className="text-3xl md:text-4xl font-display font-medium text-[#efe9de] leading-[1.15] tracking-[-0.02em] mb-4 text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#aaa398] text-sm md:text-base leading-relaxed text-balance">
          {subtitle}
        </p>
      )}
    </div>
  );
};
