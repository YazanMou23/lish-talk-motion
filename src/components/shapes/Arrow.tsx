import React, { type CSSProperties } from "react";
import type { BorderWidthKey } from "../../brand";
import {
  resolveBorderWidth,
  resolveVisualColor,
  type VisualColorToken,
} from "../../utils";

export type ArrowDirection = "left" | "right" | "up" | "down";

export interface ArrowProps {
  /** Pointing direction; defaults to `"left"` (natural Arabic RTL reading flow) */
  readonly direction?: ArrowDirection;
  /** Total arrow length in pixels; defaults to `96` */
  readonly length?: number;
  /** Arrowhead wing span in pixels; defaults to `20` */
  readonly headSize?: number;
  /** Stroke color token; defaults to `"accent"` (`#D63A2F`) */
  readonly color?: VisualColorToken;
  /** Shaft thickness token or pixels; defaults to `"thick"` (4px) */
  readonly strokeWidth?: BorderWidthKey | number;
  readonly dashed?: boolean;
  readonly opacity?: number;
  readonly className?: string;
  readonly style?: CSSProperties;
}

const DIRECTION_ROTATION: Readonly<Record<ArrowDirection, number>> = {
  right: 0,
  down: 90,
  left: 180,
  up: 270,
};

/**
 * Reusable directional SVG Arrow preserving exact aspect ratio and clean miterless joins.
 */
export const Arrow: React.FC<ArrowProps> = ({
  direction = "left",
  length = 96,
  headSize = 20,
  color = "accent",
  strokeWidth = "thick",
  dashed = false,
  opacity = 1,
  className,
  style,
}) => {
  const sw = Math.max(1, resolveBorderWidth(strokeWidth));
  const span = Math.max(headSize + sw * 2, sw * 4);
  const isVertical = direction === "up" || direction === "down";

  const width = isVertical ? span : length;
  const height = isVertical ? length : span;

  // Draw canonically pointing right inside [0..length, 0..span], then rotate cleanly.
  const midY = span / 2;
  const startX = sw;
  const tipX = Math.max(startX + headSize, length - sw);
  const headBackX = tipX - headSize * 0.72;
  const headHalfY = headSize * 0.5;
  const resolvedColor = resolveVisualColor(color);
  const rotation = DIRECTION_ROTATION[direction];

  const transformAttr = isVertical
    ? `translate(${width / 2} ${height / 2}) rotate(${rotation}) translate(${-length / 2} ${-span / 2})`
    : rotation === 180
      ? `rotate(180 ${length / 2} ${span / 2})`
      : undefined;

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
      data-lt-component="Arrow"
    >
      <g transform={transformAttr}>
        <line
          x1={startX}
          y1={midY}
          x2={tipX - sw * 0.4}
          y2={midY}
          stroke={resolvedColor}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeDasharray={dashed ? `${sw * 2.5} ${sw * 2}` : undefined}
        />
        <polyline
          points={`${headBackX},${midY - headHalfY} ${tipX},${midY} ${headBackX},${midY + headHalfY}`}
          fill="none"
          stroke={resolvedColor}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};
