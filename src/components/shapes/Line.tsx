import React, { type CSSProperties } from "react";
import type { BorderWidthKey } from "../../brand";
import {
  resolveBorderWidth,
  resolveVisualColor,
  type VisualColorToken,
} from "../../utils";

export interface LineProps {
  /** Line axis orientation; defaults to `"horizontal"` */
  readonly orientation?: "horizontal" | "vertical";
  /** Length in pixels along the primary axis; defaults to `120` */
  readonly length?: number;
  /** Stroke color token; defaults to `"strong"` (`#161412`) */
  readonly color?: VisualColorToken;
  /** Stroke width token or pixels; defaults to `"medium"` (3px) */
  readonly thickness?: BorderWidthKey | number;
  /** Applies a crisp editorial dash pattern when `true` */
  readonly dashed?: boolean;
  readonly dashArray?: string;
  readonly lineCap?: "butt" | "round" | "square";
  readonly opacity?: number;
  readonly className?: string;
  readonly style?: CSSProperties;
}

/**
 * Reusable vector Line supporting horizontal and vertical rules with crisp SVG strokes.
 */
export const Line: React.FC<LineProps> = ({
  orientation = "horizontal",
  length = 120,
  color = "strong",
  thickness = "medium",
  dashed = false,
  dashArray,
  lineCap = "round",
  opacity = 1,
  className,
  style,
}) => {
  const strokeWidth = Math.max(1, resolveBorderWidth(thickness));
  const isHorizontal = orientation === "horizontal";
  const width = isHorizontal ? length : strokeWidth;
  const height = isHorizontal ? strokeWidth : length;
  const pad = lineCap === "butt" ? 0 : strokeWidth / 2;

  const x1 = isHorizontal ? pad : width / 2;
  const y1 = isHorizontal ? height / 2 : pad;
  const x2 = isHorizontal ? Math.max(pad, width - pad) : width / 2;
  const y2 = isHorizontal ? height / 2 : Math.max(pad, height - pad);

  const resolvedDash =
    dashArray ?? (dashed ? `${strokeWidth * 3} ${strokeWidth * 2}` : undefined);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={className}
      style={{
        display: "block",
        flexShrink: 0,
        opacity,
        ...style,
      }}
      data-lt-component="Line"
    >
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={resolveVisualColor(color)}
        strokeWidth={strokeWidth}
        strokeLinecap={lineCap}
        strokeDasharray={resolvedDash}
      />
    </svg>
  );
};
