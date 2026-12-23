import React, { type CSSProperties, type ReactNode } from "react";
import {
  BRAND_ALPHA_COLORS,
  DEFAULT_TEXT_DIRECTION,
  Z_INDEX,
  type BorderWidthKey,
  type RadiusKey,
  type SpacingKey,
  type TextDirection,
} from "../../brand";
import {
  resolveBorderColor,
  resolveBorderWidth,
  resolveRadius,
  resolveSpacing,
  resolveSurfaceColor,
  type VisualBorderColor,
  type VisualSurfaceColor,
} from "../../utils";
import { PaperTexture, type PaperTextureVariant } from "./PaperTexture";

export type PaperSurfaceElevation = "none" | "subtle" | "crisp";

export interface PaperSurfaceProps {
  readonly children?: ReactNode;
  /** Semantic paper surface tone; defaults to `"surface"` (`#F7F1E1`) */
  readonly color?: VisualSurfaceColor;
  /** Inner padding using `SPACING` token or pixel value; defaults to `SPACING[6]` (24px) */
  readonly padding?: SpacingKey | number;
  /** Corner radius using `RADII` token or pixel value; defaults to `"md"` (16px) */
  readonly radius?: RadiusKey | number;
  /** Border thickness token or pixel value; defaults to `"regular"` (2px) */
  readonly borderWidth?: BorderWidthKey | number | "none";
  /** Border color token; defaults to `"subtle"` */
  readonly borderColor?: VisualBorderColor;
  /** Editorial paper lift derived from pure ink alpha tokens */
  readonly elevation?: PaperSurfaceElevation;
  /** Subtle procedural paper grain intensity (`0` to `1`); defaults to `0.16` */
  readonly textureIntensity?: number;
  readonly textureVariant?: PaperTextureVariant;
  readonly textureSeed?: number;
  readonly direction?: TextDirection;
  readonly className?: string;
  readonly style?: CSSProperties;
}

const ELEVATION_SHADOWS: Readonly<Record<PaperSurfaceElevation, string>> = {
  none: "none",
  subtle: `0 6px 18px ${BRAND_ALPHA_COLORS.inkScrim}`,
  crisp: `6px 6px 0 ${BRAND_ALPHA_COLORS.inkBorder}`,
};

/**
 * Reusable layered paper container surface for cards, panels, and editorial blocks.
 */
export const PaperSurface: React.FC<PaperSurfaceProps> = ({
  children,
  color = "surface",
  padding = 6,
  radius = "md",
  borderWidth = "regular",
  borderColor = "subtle",
  elevation = "none",
  textureIntensity = 0.16,
  textureVariant = "fine",
  textureSeed = 29,
  direction = DEFAULT_TEXT_DIRECTION,
  className,
  style,
}) => {
  const resolvedPadding = resolveSpacing(padding);
  const resolvedRadius = resolveRadius(radius);
  const resolvedBorderWidth = resolveBorderWidth(borderWidth);
  const resolvedBorderColor = resolveBorderColor(borderColor);

  const surfaceStyle: CSSProperties = {
    position: "relative",
    backgroundColor: resolveSurfaceColor(color),
    padding: resolvedPadding,
    borderRadius: resolvedRadius,
    border:
      resolvedBorderWidth > 0
        ? `${resolvedBorderWidth}px solid ${resolvedBorderColor}`
        : "none",
    boxShadow: ELEVATION_SHADOWS[elevation],
    overflow: "hidden",
    boxSizing: "border-box",
    ...style,
  };

  return (
    <div
      dir={direction}
      className={className}
      style={surfaceStyle}
      data-lt-component="PaperSurface"
    >
      <PaperTexture
        intensity={textureIntensity}
        variant={textureVariant}
        seed={textureSeed}
      />
      <div style={{ position: "relative", zIndex: Z_INDEX.content }}>
        {children}
      </div>
    </div>
  );
};
