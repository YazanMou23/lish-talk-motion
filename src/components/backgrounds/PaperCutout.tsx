import React, { useMemo, type CSSProperties, type ReactNode } from "react";
import {
  BRAND_ALPHA_COLORS,
  DEFAULT_TEXT_DIRECTION,
  Z_INDEX,
  type SpacingKey,
  type TextDirection,
} from "../../brand";
import {
  buildCutoutClipPolygon,
  resolveSpacing,
  resolveSurfaceColor,
  type PaperEdgeSide,
  type VisualSurfaceColor,
} from "../../utils";
import { PaperTexture } from "./PaperTexture";

export type PaperCutoutShadow = "none" | "subtle" | "crisp";

export interface PaperCutoutProps {
  readonly children?: ReactNode;
  /** Edges that receive deterministic torn silhouettes; defaults to `["top", "bottom"]` */
  readonly edges?: readonly PaperEdgeSide[];
  /** Cutout paper color; defaults to `"surfaceElevated"` (`#FBF7EC`) */
  readonly color?: VisualSurfaceColor;
  /** Content padding using `SPACING` token or pixels; automatically adds clearance for torn edges */
  readonly padding?: SpacingKey | number;
  /** Tear depth in pixels; defaults to `12` */
  readonly tearDepth?: number;
  /** Number of tear segments per torn edge; defaults to `36` */
  readonly segments?: number;
  /** Deterministic seed for the torn silhouette */
  readonly seed?: number;
  /** Procedural grain intensity (`0` to `1`); defaults to `0.2` */
  readonly textureIntensity?: number;
  /** Contour-following drop shadow using pure ink alpha tokens */
  readonly shadow?: PaperCutoutShadow;
  readonly width?: number | string;
  readonly height?: number | string;
  readonly direction?: TextDirection;
  readonly className?: string;
  readonly style?: CSSProperties;
}

const CUTOUT_SHADOW_FILTERS: Readonly<Record<PaperCutoutShadow, string>> = {
  none: "none",
  subtle: `drop-shadow(0 6px 12px ${BRAND_ALPHA_COLORS.inkBorder})`,
  crisp: `drop-shadow(5px 6px 0 ${BRAND_ALPHA_COLORS.inkBorderStrong})`,
};

/**
 * Deterministic torn-edge paper cutout container using CSS polygon clipping
 * paired with a contour-following drop shadow wrapper.
 */
export const PaperCutout: React.FC<PaperCutoutProps> = ({
  children,
  edges = ["top", "bottom"],
  color = "surfaceElevated",
  padding = 6,
  tearDepth = 12,
  segments = 36,
  seed = 101,
  textureIntensity = 0.2,
  shadow = "subtle",
  width,
  height,
  direction = DEFAULT_TEXT_DIRECTION,
  className,
  style,
}) => {
  const edgeSet = useMemo(() => new Set<PaperEdgeSide>(edges), [edges]);

  const clipPath = useMemo(
    () =>
      buildCutoutClipPolygon({
        edges,
        tearDepthPx: tearDepth,
        segments,
        seed,
      }),
    [edges, tearDepth, segments, seed],
  );

  const basePad = resolveSpacing(padding);
  const padTop = basePad + (edgeSet.has("top") ? tearDepth : 0);
  const padRight = basePad + (edgeSet.has("right") ? tearDepth : 0);
  const padBottom = basePad + (edgeSet.has("bottom") ? tearDepth : 0);
  const padLeft = basePad + (edgeSet.has("left") ? tearDepth : 0);

  const outerStyle: CSSProperties = {
    position: "relative",
    width,
    height,
    filter: CUTOUT_SHADOW_FILTERS[shadow],
    ...style,
  };

  const innerStyle: CSSProperties = {
    position: "relative",
    width: "100%",
    height: height !== undefined ? "100%" : undefined,
    backgroundColor: resolveSurfaceColor(color),
    clipPath,
    WebkitClipPath: clipPath,
    paddingTop: padTop,
    paddingRight: padRight,
    paddingBottom: padBottom,
    paddingLeft: padLeft,
    boxSizing: "border-box",
    overflow: "hidden",
  };

  return (
    <div
      dir={direction}
      className={className}
      style={outerStyle}
      data-lt-component="PaperCutout"
    >
      <div style={innerStyle}>
        <PaperTexture
          intensity={textureIntensity}
          variant="warm"
          seed={seed + 7}
        />
        <div style={{ position: "relative", zIndex: Z_INDEX.content }}>
          {children}
        </div>
      </div>
    </div>
  );
};
