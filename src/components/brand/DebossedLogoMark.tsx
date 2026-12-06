import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface DebossedLogoMarkProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  framed?: boolean;
}

/**
 * Tactile 3D Debossed Setupr Emblem
 * Renders Setupr's exact 3-tile rotated icon mark (setupr-icon.svg geometry)
 * physically recessed/stamped into a warm Signal Orange matte surface with
 * directional upper-left cavity shadows and lower-right catchlight rims.
 */
export const DebossedLogoMark: React.FC<DebossedLogoMarkProps> = ({
  className,
  size = "md",
  framed = true,
}) => {
  const uid = useId().replace(/:/g, "");
  const filterId = `setupr-deboss-${uid}`;
  const gradId = `setupr-cavity-grad-${uid}`;
  const bgGradId = `setupr-surface-grad-${uid}`;

  const sizeClass =
    size === "sm" ? "w-28 h-28" : size === "lg" ? "w-56 h-56 md:w-64 md:h-64" : "w-44 h-44";

  const svgMark = (
    <svg
      viewBox="-18 -18 214 204"
      className={cn("select-none overflow-visible", sizeClass, !framed && className)}
      role="img"
      aria-label="Setupr debossed three-block brand mark"
    >
      <defs>
        <radialGradient id={bgGradId} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#F57205" />
          <stop offset="58%" stopColor="#E96900" />
          <stop offset="100%" stopColor="#CC5500" />
        </radialGradient>

        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B84700" />
          <stop offset="55%" stopColor="#D65800" />
          <stop offset="100%" stopColor="#EB6A00" />
        </linearGradient>

        <filter id={filterId} x="-25%" y="-25%" width="150%" height="150%">
          <feComponentTransfer in="SourceAlpha" result="inverted">
            <feFuncA type="table" tableValues="1 0" />
          </feComponentTransfer>
          <feGaussianBlur in="inverted" stdDeviation="4.5" result="blurred" />
          <feOffset in="blurred" dx="4" dy="5" result="offsetblur" />
          <feFlood floodColor="#541B00" floodOpacity="0.62" result="shadowColor" />
          <feComposite in="shadowColor" in2="offsetblur" operator="in" result="maskedShadow" />
          <feComposite in="maskedShadow" in2="SourceAlpha" operator="in" result="innerShadow" />

          <feOffset in="SourceAlpha" dx="1.8" dy="2.2" result="rimShift" />
          <feComposite in="rimShift" in2="SourceAlpha" operator="out" result="rimMask" />
          <feFlood floodColor="#FFB26B" floodOpacity="0.52" result="rimColor" />
          <feComposite in="rimColor" in2="rimMask" operator="in" result="bottomRim" />

          <feOffset in="SourceAlpha" dx="-1.2" dy="-1.2" result="creaseShift" />
          <feComposite in="creaseShift" in2="SourceAlpha" operator="out" result="creaseMask" />
          <feFlood floodColor="#7A2900" floodOpacity="0.45" result="creaseColor" />
          <feComposite in="creaseColor" in2="creaseMask" operator="in" result="topCrease" />

          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="innerShadow" />
            <feMergeNode in="bottomRim" />
            <feMergeNode in="topCrease" />
          </feMerge>
        </filter>
      </defs>

      <g filter={`url(#${filterId})`}>
        <rect
          x="94"
          y="11"
          width="72"
          height="72"
          rx="12"
          ry="12"
          fill={`url(#${gradId})`}
          transform="rotate(-51.05, 130, 47)"
        />
        <rect
          x="42"
          y="91"
          width="72"
          height="72"
          rx="12"
          ry="12"
          fill={`url(#${gradId})`}
          transform="rotate(-13.46, 78, 127)"
        />
        <rect
          x="0"
          y="8"
          width="72"
          height="72"
          rx="12"
          ry="12"
          fill={`url(#${gradId})`}
          transform="rotate(-2.64, 36, 44)"
        />
      </g>
    </svg>
  );

  if (!framed) return svgMark;

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden select-none",
        className
      )}
      style={{
        background:
          "radial-gradient(circle at 36% 32%, #F57205 0%, #E96900 58%, #CC5400 100%)",
      }}
    >
      {svgMark}
    </div>
  );
};
