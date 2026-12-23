import React, { type CSSProperties, type ReactNode } from "react";
import type { BorderWidthKey, RadiusKey } from "../../brand";
import {
  resolveBorderWidth,
  resolveRadius,
  resolveVisualColor,
  type VisualColorToken,
} from "../../utils";

export interface RoundedRectangleProps {
  readonly width?: number;
  readonly height?: number;
  /** Corner radius from `RADII` tokens or pixel value; defaults to `"md"` (16px) */
  readonly radius?: RadiusKey | number;
  /** Fill color token; defaults to `"surfaceElevated"` (`#FBF7EC`) */
  readonly fill?: VisualColorToken;
  readonly stroke?: VisualColorToken;
  readonly strokeWidth?: BorderWidthKey | number | "none";
  readonly strokeDasharray?: string;
  readonly opacity?: number;
  readonly children?: ReactNode;
  readonly className?: string;
  readonly style?: CSSProperties;
}

/**
 * Reusable SVG RoundedRectangle backed by brand radius and color tokens.
 */
export const RoundedRectangle: React.FC<RoundedRectangleProps> = ({
  width = 140,
  height = 64,
  radius = "md",
  fill = "surfaceElevated",
  stroke = "strong",
  strokeWidth,
  strokeDasharray,
  opacity = 1,
  children,
  className,
  style,
}) => {
  const resolvedStrokeWidth =
    strokeWidth !== undefined
      ? resolveBorderWidth(strokeWidth)
      : stroke !== undefined
        ? resolveBorderWidth("regular")
        : 0;
  const inset = resolvedStrokeWidth / 2;
  const innerWidth = Math.max(0, width - resolvedStrokeWidth);
  const innerHeight = Math.max(0, height - resolvedStrokeWidth);
  const rawRadius = resolveRadius(radius);
  const clampedRadius = Math.min(rawRadius, innerWidth / 2, innerHeight / 2);

  return (
    <div
      className={className}
      style={{
        position: "relative",
        width,
        height,
        flexShrink: 0,
        opacity,
        ...style,
      }}
      data-lt-component="RoundedRectangle"
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        style={{ display: "block", width: "100%", height: "100%" }}
      >
        <rect
          x={inset}
          y={inset}
          width={innerWidth}
          height={innerHeight}
          rx={clampedRadius}
          ry={clampedRadius}
          fill={resolveVisualColor(fill)}
          stroke={stroke ? resolveVisualColor(stroke) : "none"}
          strokeWidth={resolvedStrokeWidth}
          strokeDasharray={strokeDasharray}
        />
      </svg>
      {children !== undefined ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
};
