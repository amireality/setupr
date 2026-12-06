import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  icon?: ReactNode;
  badge?: string;
  badge2?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  alignment?: "center" | "left";
  inverted?: boolean;
  className?: string;
}

export const SectionHeader = ({
  badge,
  title,
  subtitle,
  alignment = "left",
  inverted = false,
  className,
}: SectionHeaderProps) => {
  const pillClasses = inverted
    ? "bg-[#191918] text-[#F4F3EE] border-[#F4F3EE]/25"
    : "bg-[#FFFFFF] text-[#0D0D0D] border-[#0D0D0D]";
  const titleColor = inverted ? "text-[#FFFFFF]" : "text-[#0D0D0D]";
  const subtitleColor = inverted ? "text-[#F4F3EE]/80" : "text-[#4A4A48]";

  return (
    <div
      className={cn(
        "flex flex-col pb-10 md:pb-12 w-full",
        alignment === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {badge && (
        <div
          className={cn(
            "inline-flex items-center gap-2 border-2 px-3 py-1 mb-5 text-xs font-semibold uppercase tracking-[0.06em]",
            pillClasses
          )}
        >
          <span className="h-2 w-2 bg-[#E96900] shrink-0" />
          <span>{badge}</span>
        </div>
      )}

      <div className={cn(alignment === "center" ? "max-w-3xl mx-auto" : "max-w-3xl")}>
        <h2
          className={cn(
            "text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-[1.06] tracking-[-0.03em] mb-4 text-balance",
            titleColor
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              "text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl",
              alignment === "center" ? "mx-auto" : "",
              subtitleColor
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
