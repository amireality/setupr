"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ServiceIllustrationProps {
  category: string;
  serviceId?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const CATEGORY_VISUALS: Record<
  string,
  { src: string; alt: string; bg: string }
> = {
  "business-formation": {
    src: "/images/reference/yellow-paperclip.jpg",
    alt: "Minimalist yellow paperclip composition representing structured business formation",
    bg: "bg-[#F6E04C]",
  },
  "trust-compliance": {
    src: "/images/reference/layers-glass.jpg",
    alt: "Layered frosted architectural panes representing corporate governance and compliance",
    bg: "bg-[#9E1616]",
  },
  "digital-presence": {
    src: "/images/editorial/hero-web-systems.jpg",
    alt: "Brushed anodized server blades with Signal Orange connector pin for web engineering",
    bg: "bg-[#D9D8D3]",
  },
  operations: {
    src: "/images/reference/runway-alignment.jpg",
    alt: "Overhead twin aircraft aligned on runway representing synchronized operations",
    bg: "bg-[#222C2E]",
  },
  visibility: {
    src: "/images/reference/sky-knit-blue.jpg",
    alt: "Textured cobalt azure surface representing cloud infrastructure and digital reach",
    bg: "bg-[#5B87B3]",
  },
  "ai-business": {
    src: "/images/editorial/lab-mcp-optics.jpg",
    alt: "Precision optical glass prism beside steel rail representing autonomous workflows",
    bg: "bg-[#E6EDF7]",
  },
};

export const ServiceIllustration = ({
  category,
  size = "md",
  className,
}: ServiceIllustrationProps) => {
  const key = (category || "").toLowerCase();
  const visual = CATEGORY_VISUALS[key] || {
    src: "/images/editorial/bundle-presence-studio.jpg",
    alt: "Setupr capability visual",
    bg: "bg-[#E6EDF7]",
  };

  const scaleClasses = {
    sm: "w-28 aspect-[4/3]",
    md: "w-48 aspect-[4/3]",
    lg: "w-full max-w-[320px] aspect-[4/3]",
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden border-2 border-[#0D0D0D] shadow-[3px_3px_0_#0D0D0D] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5",
        visual.bg,
        scaleClasses[size],
        className
      )}
    >
      <img
        src={visual.src}
        alt={visual.alt}
        className="w-full h-full object-cover object-center"
        loading="eager"
      />
    </div>
  );
};
