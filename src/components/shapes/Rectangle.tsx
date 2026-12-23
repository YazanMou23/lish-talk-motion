import React, { type CSSProperties, type ReactNode } from "react";
import type { BorderWidthKey } from "../../brand";
import {
  resolveBorderWidth,
  resolveVisualColor,
  type VisualColorToken,
} from "../../utils";

export interface RectangleProps {
  readonly width?: number;
  readonly height?: number;
  /** Fill color token; defaults to `"ink"` (`#161412`) */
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
 * Reusable sharp-cornered SVG Rectangle with brand tokens and inset stroke safety.
 */
export const Rectangle: React.FC<RectangleProps> = ({
  width = 120,
  height = 64,
  fill = "ink",
  stroke,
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
      data-lt-component="Rectangle"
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
