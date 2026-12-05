"use client";
import React from "react";
import { cn } from "@/lib/utils";

export const LampContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center overflow-hidden bg-background w-full py-16 md:py-20",
        className
      )}
    >
      <div className="relative z-10 flex flex-col items-center px-5 w-full">
        {children}
      </div>
    </div>
  );
};
