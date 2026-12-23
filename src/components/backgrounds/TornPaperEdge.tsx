import React, { useMemo, type CSSProperties } from "react";
import type { BorderWidthKey } from "../../brand";
import {
  buildTornEdgePaths,
  resolveBorderColor,
  resolveBorderWidth,
  resolveSurfaceColor,
  type PaperEdgeSide,
  type VisualBorderColor,
  type VisualSurfaceColor,
} from "../../utils";

export interface TornPaperEdgeProps {
  /** Which side of the strip has the torn deckled contour */
  readonly edge?: PaperEdgeSide;
  /** Fill color of the torn paper strip; defaults to `"surfaceElevated"` (`#FBF7EC`) */
  readonly color?: VisualSurfaceColor;
  /** Length along the edge axis (width for top/bottom, height for left/right) */
  readonly length?: number | string;
  /** Strip thickness perpendicular to the edge in pixels; defaults to `24` */
  readonly thickness?: number;
  /** Tear depth amplitude in pixels; defaults to `14` */
  readonly amplitude?: number;
  /** Number of deterministic edge segments; defaults to `44` */
  readonly segments?: number;
  /** Deterministic seed controlling the organic tear silhouette */
  readonly seed?: number;
  /** Optional subtle stroke along the torn edge */
  readonly strokeColor?: VisualBorderColor;
  readonly strokeWidth?: BorderWidthKey | number;
  readonly className?: string;
  readonly style?: CSSProperties;
}

/**
 * Deterministic SVG torn paper edge strip.
 * Renders cleanly at 1080x1920 with zero external assets and zero render-to-render randomness.
 */
export const TornPaperEdge: React.FC<TornPaperEdgeProps> = ({
  edge = "bottom",
  color = "surfaceElevated",
  length = "100%",
  thickness = 24,
  amplitude = 14,
  segments = 44,
  seed = 42,
  strokeColor,
  strokeWidth = "hairline",
  className,
  style,
}) => {
  const isHorizontal = edge === "top" || edge === "bottom";
  const viewBoxWidth = isHorizontal ? 1080 : thickness;
  const viewBoxHeight = isHorizontal ? thickness : 1080;

  const { fillPath, strokePath } = useMemo(
    () =>
      buildTornEdgePaths({
        edge,
        viewBoxWidth,
        viewBoxHeight,
        amplitude,
        segments,
        seed,
      }),
    [edge, viewBoxWidth, viewBoxHeight, amplitude, segments, seed],
  );

  const resolvedFill = resolveSurfaceColor(color);
  const resolvedStroke = strokeColor ? resolveBorderColor(strokeColor) : undefined;
  const resolvedStrokeWidth = resolveBorderWidth(strokeWidth);

  const wrapperStyle: CSSProperties = {
    display: "block",
    width: isHorizontal ? length : thickness,
    height: isHorizontal ? thickness : length,
    flexShrink: 0,
    lineHeight: 0,
    ...style,
  };

  return (
    <svg
      viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      style={wrapperStyle}
      data-lt-component="TornPaperEdge"
    >
      <path d={fillPath} fill={resolvedFill} />
      {resolvedStroke && resolvedStrokeWidth > 0 ? (
        <path
          d={strokePath}
          fill="none"
          stroke={resolvedStroke}
          strokeWidth={resolvedStrokeWidth}
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
      ) : null}
    </svg>
  );
};
