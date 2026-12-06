"use client";

import type { ComponentProps, CSSProperties } from "react";
import * as Hairline from "@lucasmarkes/hairline/react";

/**
 * Setupr CAD tokens for @lucasmarkes/hairline figures.
 * Maps Hairline's single-stroke hierarchy cleanly into Setupr's Swiss palette:
 * crisp ink silhouette edges (`#0D0D0D`), Signal Orange active highlights
 * (`#E96900`), warm paper plates, and quiet interior structural lines.
 */
export function buildHairlineTokens(options?: {
  plateColor?: string;
  highlightColor?: string;
  edgeColor?: string;
  midColor?: string;
  loColor?: string;
  strokeWidth?: string;
}): CSSProperties {
  return {
    "--hairline-plate": options?.plateColor ?? "#FFFFFF",
    "--hairline-hi": options?.highlightColor ?? "#E96900",
    "--hairline-edge": options?.edgeColor ?? "#0D0D0D",
    "--hairline-mid": options?.midColor ?? "#6E6C65",
    "--hairline-lo": options?.loColor ?? "#D4D2C9",
    "--hairline-stroke": options?.strokeWidth ?? "1.15",
  } as CSSProperties;
}

type StyledHairlineProps<T extends React.ComponentType<any>> = ComponentProps<T> & {
  plateColor?: string;
  highlightColor?: string;
};

function withSetuprTheme<T extends React.ComponentType<any>>(Comp: T, displayName: string) {
  const Wrapped = ({ plateColor, highlightColor, style, ...props }: StyledHairlineProps<T>) => {
    const baseTokens = buildHairlineTokens({ plateColor, highlightColor });
    return <Comp style={{ ...baseTokens, ...style }} {...(props as any)} />;
  };
  Wrapped.displayName = `Setupr${displayName}`;
  return Wrapped;
}

export const HairlineRiffle = withSetuprTheme(Hairline.Riffle, "Riffle");
export const HairlineTerrain = withSetuprTheme(Hairline.Terrain, "Terrain");
export const HairlineExploded = withSetuprTheme(Hairline.Exploded, "Exploded");
export const HairlineCabinet = withSetuprTheme(Hairline.Cabinet, "Cabinet");
export const HairlineBranches = withSetuprTheme(Hairline.Branches, "Branches");
export const HairlineVault = withSetuprTheme(Hairline.Vault, "Vault");
export const HairlineRelay = withSetuprTheme(Hairline.Relay, "Relay");
export const HairlineSettle = withSetuprTheme(Hairline.Settle, "Settle");
export const HairlineFormat = withSetuprTheme(Hairline.Format, "Format");
export const HairlineStack = withSetuprTheme(Hairline.Stack, "Stack");
export const HairlineRouter = withSetuprTheme(Hairline.Router, "Router");
export const HairlineHub = withSetuprTheme(Hairline.Hub, "Hub");
