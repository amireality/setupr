"use client";

import { cn } from "@/lib/utils";

export const AnimatedGridBackground = ({ className }: { className?: string }) => {
  return (
    <div className={cn("fixed inset-0 pointer-events-none overflow-hidden", className)}>
      {/* Quiet architectural drafting grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(239, 233, 222, 0.5) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(239, 233, 222, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />
    </div>
  );
};
