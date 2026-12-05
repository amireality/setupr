"use client";

import { cn } from "@/lib/utils";
import { useMemo } from "react";

interface TileData {
  key: string;
  accent: boolean;
  stepped: boolean;
  sizeClass: string;
}

export const ThreeDMarquee = ({
  className,
}: {
  images?: string[];
  className?: string;
}) => {
  // Architectural 3-block geometric grid echoing Setupr's stepped mark without neon glow or heavy loops
  const columns = useMemo(() => {
    const colCount = 8;
    const rowsPerCol = 10;
    const cols: TileData[][] = [];

    for (let c = 0; c < colCount; c++) {
      const colTiles: TileData[] = [];
      for (let r = 0; r < rowsPerCol; r++) {
        // Highlight selective 3-tile clusters with subtle ember hairline/tint
        const clusterHash = (c * 7 + r * 3) % 11;
        const isAccent = clusterHash === 0 || clusterHash === 4;
        const isStepped = (c + r) % 3 === 0;
        colTiles.push({
          key: `${c}-${r}`,
          accent: isAccent,
          stepped: isStepped,
          sizeClass: "w-16 h-16 md:w-24 md:h-24",
        });
      }
      cols.push(colTiles);
    }
    return cols;
  }, []);

  return (
    <div className={cn("mx-auto block h-full w-full overflow-hidden select-none", className)} aria-hidden="true">
      <div
        className="relative flex h-full w-full items-center justify-center"
        style={{ perspective: "1400px" }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden"
          style={{
            transform: "rotateX(54deg) rotateZ(-42deg)",
            transformStyle: "preserve-3d",
          }}
        >
          <div className="grid grid-cols-5 md:grid-cols-8 gap-2.5 w-[220%] md:w-[260%] h-[220%] md:h-[260%]">
            {columns.map((column, colIndex) => (
              <div
                key={`marquee-col-${colIndex}`}
                className="flex flex-col items-center gap-2.5"
                style={{
                  transform: colIndex % 2 === 1 ? "translateY(24px)" : "none",
                }}
              >
                {column.map((tile) => (
                  <div
                    key={tile.key}
                    className={cn(
                      tile.sizeClass,
                      "rounded-lg shrink-0 border transition-colors",
                      tile.accent
                        ? "bg-[#f06e24]/[0.11] border-[#f06e24]/30"
                        : tile.stepped
                        ? "bg-[#262421]/70 border-[rgba(239,233,222,0.08)]"
                        : "bg-[#1c1a18]/60 border-[rgba(239,233,222,0.05)]"
                    )}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
