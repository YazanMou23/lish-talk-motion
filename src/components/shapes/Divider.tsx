import React, { type CSSProperties } from "react";
import {
  BRAND_COLORS,
  type BorderWidthKey,
  type SpacingKey,
} from "../../brand";
import {
  resolveBorderColor,
  resolveBorderWidth,
  resolveSpacing,
  type VisualBorderColor,
} from "../../utils";

export type DividerVariant = "solid" | "dashed" | "double" | "accent";

export interface DividerProps {
  /** Orientation; defaults to `"horizontal"` */
  readonly orientation?: "horizontal" | "vertical";
  /** Border color token; defaults to `"medium"` */
  readonly color?: VisualBorderColor;
  /** Thickness token or pixel value; defaults to `"regular"` (2px) */
  readonly thickness?: BorderWidthKey | number;
  /** Visual style preset */
  readonly variant?: DividerVariant;
  /** Explicit length (width for horizontal, height for vertical); defaults to `"100%"` */
  readonly length?: number | string;
  /** Symmetric outer margin along the cross-axis using `SPACING` token or pixels */
  readonly spacing?: SpacingKey | number;
  readonly opacity?: number;
  readonly className?: string;
  readonly style?: CSSProperties;
}

/**
 * Editorial structural divider supporting solid, dashed, double-rule, and
 * LISH.TALK red-accented bar treatments.
 */
export const Divider: React.FC<DividerProps> = ({
  orientation = "horizontal",
  color = "medium",
  thickness = "regular",
  variant = "solid",
  length = "100%",
  spacing = 0,
  opacity = 1,
  className,
  style,
}) => {
  const isHorizontal = orientation === "horizontal";
  const resolvedThickness = Math.max(1, resolveBorderWidth(thickness));
  const resolvedColor = resolveBorderColor(color);
  const resolvedMargin = resolveSpacing(spacing);

  if (variant === "accent" && isHorizontal) {
    return (
      <div
        aria-hidden="true"
        className={className}
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          width: length,
          marginTop: resolvedMargin,
          marginBottom: resolvedMargin,
          opacity,
          ...style,
        }}
        data-lt-component="Divider"
      >
        <div
          style={{
            width: 72,
            height: resolvedThickness + 2,
            backgroundColor: BRAND_COLORS.accentRed,
            flexShrink: 0,
          }}
        />
        <div
          style={{
            flex: 1,
            height: resolvedThickness,
            backgroundColor: resolvedColor,
          }}
        />
      </div>
    );
  }

  const borderStyle =
    variant === "dashed"
      ? "dashed"
      : variant === "double"
        ? "double"
        : "solid";

  const effectiveThickness =
    variant === "double" ? Math.max(resolvedThickness * 2, 4) : resolvedThickness;

  const dividerStyle: CSSProperties = isHorizontal
    ? {
        width: length,
        height: 0,
        borderTop: `${effectiveThickness}px ${borderStyle} ${resolvedColor}`,
        marginTop: resolvedMargin,
        marginBottom: resolvedMargin,
        opacity,
        flexShrink: 0,
        ...style,
      }
    : {
        width: 0,
        height: length,
        alignSelf: length === "100%" ? "stretch" : undefined,
        borderRight: `${effectiveThickness}px ${borderStyle} ${resolvedColor}`,
        marginLeft: resolvedMargin,
        marginRight: resolvedMargin,
        opacity,
        flexShrink: 0,
        ...style,
      };

  return (
    <div
      aria-hidden="true"
      className={className}
      style={dividerStyle}
      data-lt-component="Divider"
    />
  );
};
