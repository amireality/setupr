"use client";

import { cn } from "@/lib/utils";

export const AnimatedGridBackground = ({ className }: { className?: string }) => {
  return (
    <div className={cn("fixed inset-0 pointer-events-none overflow-hidden", className)}>
      {/* Subtle architectural paper grid for Warm Ivory canvas */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(37, 42, 48, 0.65) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(37, 42, 48, 0.65) 1px, transparent 1px)
          `,
          backgroundSize: "52px 52px",
        }}
      />
    </div>
  );
};
