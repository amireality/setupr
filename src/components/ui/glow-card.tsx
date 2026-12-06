"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "primary" | "secondary" | "accent";
}

export const GlowCard = ({ children, className }: GlowCardProps) => {
  return (
    <div className={cn("group relative", className)}>
      <div
        className={cn(
          "relative bg-[#FFFFFF] border-2 border-[#252A30]/15 rounded-2xl transition-colors duration-200",
          "group-hover:border-[#252A30]"
        )}
      >
        {children}
      </div>
    </div>
  );
};
