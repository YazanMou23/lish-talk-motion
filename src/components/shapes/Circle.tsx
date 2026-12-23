import React, { type CSSProperties, type ReactNode } from "react";
import type { BorderWidthKey } from "../../brand";
import {
  resolveBorderWidth,
  resolveVisualColor,
  type VisualColorToken,
} from "../../utils";

export interface CircleProps {
  /** Circle diameter in pixels (enforces exact 1:1 aspect ratio) */
  readonly size?: number;
  /** Fill color token; defaults to `"accent"` (`#D63A2F`) */
  readonly fill?: VisualColorToken;
  /** Optional stroke color token */
  readonly stroke?: VisualColorToken;
  /** Stroke width token or pixels; defaults to `"none"` unless `stroke` is set */
  readonly strokeWidth?: BorderWidthKey | number | "none";
  readonly strokeDasharray?: string;
  readonly opacity?: number;
  /** Optional centered content rendered inside the circle */
  readonly children?: ReactNode;
  readonly className?: string;
  readonly style?: CSSProperties;
}

/**
 * Reusable vector Circle preserving exact 1:1 aspect ratio with crisp inset strokes.
 */
export const Circle: React.FC<CircleProps> = ({
  size = 64,
  fill = "accent",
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
  const radius = Math.max(0, size / 2 - resolvedStrokeWidth / 2);
  const center = size / 2;

  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: size,
        height: size,
        flexShrink: 0,
        opacity,
        ...style,
      }}
      data-lt-component="Circle"
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        style={{ display: "block", width: "100%", height: "100%" }}
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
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
