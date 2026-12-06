"use client";

import { cn } from "@/lib/utils";
import {
  HairlineBranches,
  HairlineCabinet,
  HairlineExploded,
  HairlineRelay,
  HairlineRiffle,
  HairlineSettle,
  HairlineVault,
} from "@/components/ui/hairline";
import { SetuprBlocks } from "@/components/ui/SetuprBlocks";

interface BlogThumbnailProps {
  category: string;
  slug?: string;
  index?: number;
  className?: string;
}

type CoverEntry =
  | { kind: "image"; src: string; alt: string; bg: string }
  | { kind: "hairline"; component: string; bg: string };

const EDITORIAL_COVERS: CoverEntry[] = [
  {
    kind: "image",
    src: "/images/editorial/art-orange-silhouettes.jpg",
    alt: "High-contrast black furniture silhouettes on vivid Setupr orange backdrop",
    bg: "bg-[#E96900]",
  },
  {
    kind: "image",
    src: "/images/editorial/art-bauhaus-matrix.jpg",
    alt: "Swiss Bauhaus halftone dot and cross pattern composition",
    bg: "bg-[#D92B2B]",
  },
  {
    kind: "image",
    src: "/images/editorial/art-circuit-network.jpg",
    alt: "Architectural routing lines and multicolor square node matrix on black",
    bg: "bg-[#0D0D0D]",
  },
  {
    kind: "image",
    src: "/images/editorial/art-perspective-grid.jpg",
    alt: "Deep architectural perspective grid corridor",
    bg: "bg-[#0D0D0D]",
  },
  {
    kind: "hairline",
    component: "SetuprBlocks",
    bg: "bg-[#B8C8A8]",
  },
  {
    kind: "image",
    src: "/images/editorial/bundle-starter-desk.jpg",
    alt: "Minimalist launch journal with matte black pen and amber glass prism",
    bg: "bg-[#F4F3EE]",
  },
  {
    kind: "image",
    src: "/images/editorial/hero-web-systems.jpg",
    alt: "Brushed anodized server blades with Signal Orange connector pin",
    bg: "bg-[#D9D8D3]",
  },
  {
    kind: "hairline",
    component: "Exploded",
    bg: "bg-[#E6EDF7]",
  },
  {
    kind: "image",
    src: "/images/editorial/hero-formation-seal.jpg",
    alt: "Cream cotton archival folders beside black steel seal press",
    bg: "bg-[#F4F3EE]",
  },
  {
    kind: "image",
    src: "/images/editorial/bundle-presence-studio.jpg",
    alt: "Cobalt blue and frosted glass architectural slabs",
    bg: "bg-[#E6EDF7]",
  },
  {
    kind: "hairline",
    component: "Riffle",
    bg: "bg-[#FBF4D8]",
  },
  {
    kind: "image",
    src: "/images/editorial/tech-rack-minimal.jpg",
    alt: "Matte black keypad beside brushed aluminum rocker switch",
    bg: "bg-[#D9D8D3]",
  },
  {
    kind: "image",
    src: "/images/editorial/bundle-single-module.jpg",
    alt: "Sculpted Signal Orange hardware module seated in slate recess",
    bg: "bg-[#252A30]",
  },
  {
    kind: "hairline",
    component: "Relay",
    bg: "bg-[#E9DDC9]",
  },
  {
    kind: "image",
    src: "/images/editorial/services-grid-architecture.jpg",
    alt: "Overhead modernist white courtyard grid with terracotta beam",
    bg: "bg-[#E8E6E0]",
  },
  {
    kind: "image",
    src: "/images/editorial/lab-mcp-optics.jpg",
    alt: "Precision optical glass prism beside brushed steel track",
    bg: "bg-[#E6EDF7]",
  },
  {
    kind: "hairline",
    component: "Cabinet",
    bg: "bg-[#FFFFFF]",
  },
  {
    kind: "image",
    src: "/images/editorial/about-studio-architecture.jpg",
    alt: "Sunlit modernist coffered concrete architectural ceiling",
    bg: "bg-[#222C2E]",
  },
  {
    kind: "hairline",
    component: "Branches",
    bg: "bg-[#F4F3EE]",
  },
  {
    kind: "hairline",
    component: "Settle",
    bg: "bg-[#E9DDC9]",
  },
  {
    kind: "hairline",
    component: "Vault",
    bg: "bg-[#E6EDF7]",
  },
];

function hashSlug(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

const PLATE_HEX: Record<string, string> = {
  "bg-[#B8C8A8]": "#B8C8A8",
  "bg-[#E6EDF7]": "#E6EDF7",
  "bg-[#FBF4D8]": "#FBF4D8",
  "bg-[#E9DDC9]": "#E9DDC9",
  "bg-[#FFFFFF]": "#FFFFFF",
  "bg-[#F4F3EE]": "#F4F3EE",
};

const BlogThumbnail = ({ category, slug, index, className }: BlogThumbnailProps) => {
  const slot =
    typeof index === "number"
      ? index % EDITORIAL_COVERS.length
      : hashSlug(slug || category || "setupr") % EDITORIAL_COVERS.length;

  const entry = EDITORIAL_COVERS[slot];

  if (entry.kind === "image") {
    return (
      <div className={cn("relative overflow-hidden w-full h-full", entry.bg, className)}>
        <img
          src={entry.src}
          alt={entry.alt}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
      </div>
    );
  }

  const plate = PLATE_HEX[entry.bg] || "#FFFFFF";

  return (
    <div
      className={cn(
        "relative overflow-hidden w-full h-full flex items-center justify-center p-3",
        entry.bg,
        className
      )}
    >
      <div className="w-full max-w-[190px]">
        {entry.component === "SetuprBlocks" && <SetuprBlocks plateColor={plate} play />}
        {entry.component === "Exploded" && <HairlineExploded plateColor={plate} play intensity={0.6} />}
        {entry.component === "Riffle" && <HairlineRiffle plateColor={plate} play intensity={0.55} />}
        {entry.component === "Relay" && <HairlineRelay plateColor={plate} play intensity={0.6} />}
        {entry.component === "Cabinet" && <HairlineCabinet plateColor={plate} play intensity={0.6} />}
        {entry.component === "Branches" && <HairlineBranches plateColor={plate} play intensity={0.6} />}
        {entry.component === "Settle" && <HairlineSettle plateColor={plate} play intensity={0.65} />}
        {entry.component === "Vault" && <HairlineVault plateColor={plate} play intensity={0.6} />}
      </div>
    </div>
  );
};

export default BlogThumbnail;
