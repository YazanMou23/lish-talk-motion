import React, { type CSSProperties, type ReactNode } from "react";
import {
  BRAND_COLORS,
  BORDER_WIDTHS,
  DEFAULT_TEXT_DIRECTION,
  RADII,
  SEMANTIC_COLORS,
  type FontWeightValue,
  type TextDirection,
} from "../../brand";
import type {
  EntranceAnimationProps,
  HighlightVariant,
  SemanticTextColor,
} from "../../types";
import { segmentBidiText } from "../../utils";
import { resolveSemanticTextColor } from "./resolveColor";

export interface HighlightTextProps {
  readonly children: ReactNode;
  /** Visual emphasis style for the highlighted phrase */
  readonly variant?: HighlightVariant;
  /** Optional semantic text color override */
  readonly color?: SemanticTextColor;
  /** Optional font weight override */
  readonly fontWeight?: FontWeightValue;
  /** Text direction; defaults to Arabic-first RTL */
  readonly direction?: TextDirection;
  /** Isolates embedded Latin/English segments inside RTL text */
  readonly isolateBidi?: boolean;
  /** Forward-compatible entrance animation props (static in Phase 3) */
  readonly animation?: EntranceAnimationProps;
  readonly className?: string;
  readonly style?: CSSProperties;
}

const getVariantStyles = (
  variant: HighlightVariant,
  color?: SemanticTextColor,
): CSSProperties => {
  switch (variant) {
    case "marker":
      return {
        backgroundColor: BRAND_COLORS.accentRed,
        color: color
          ? resolveSemanticTextColor(color)
          : SEMANTIC_COLORS.text.onAccent,
        padding: "2px 14px 4px",
        borderRadius: RADII.sm,
        boxDecorationBreak: "clone",
        WebkitBoxDecorationBreak: "clone",
      };
    case "accent":
      return {
        color: color
          ? resolveSemanticTextColor(color)
          : SEMANTIC_COLORS.text.accent,
      };
    case "underline":
      return {
        color: color ? resolveSemanticTextColor(color) : "inherit",
        textDecorationLine: "underline",
        textDecorationColor: BRAND_COLORS.accentRed,
        textDecorationThickness: "4px",
        textUnderlineOffset: "10px",
      };
    case "pill":
      return {
        backgroundColor: SEMANTIC_COLORS.background.surfaceElevated,
        color: color
          ? resolveSemanticTextColor(color)
          : SEMANTIC_COLORS.text.primary,
        border: `${BORDER_WIDTHS.regular}px solid ${SEMANTIC_COLORS.border.strong}`,
        padding: "2px 14px 4px",
        borderRadius: RADII.sm,
        boxDecorationBreak: "clone",
        WebkitBoxDecorationBreak: "clone",
      };
  }
};

const renderHighlightContent = (
  children: ReactNode,
  direction: TextDirection,
  isolateBidi: boolean,
): ReactNode => {
  if (!isolateBidi || typeof children !== "string") {
    return children;
  }

  const segments = segmentBidiText(children, direction);
  if (segments.length === 1 && !segments[0].isolateLtr) {
    return children;
  }

  return segments.map((segment, index) =>
    segment.isolateLtr ? (
      <bdi key={index} dir="ltr" style={{ unicodeBidi: "isolate" }}>
        {segment.text}
      </bdi>
    ) : (
      <React.Fragment key={index}>{segment.text}</React.Fragment>
    ),
  );
};

/**
 * Inline phrase/word highlighter preserving native Arabic shaping and line wrapping.
 */
export const HighlightText: React.FC<HighlightTextProps> = ({
  children,
  variant = "marker",
  color,
  fontWeight,
  direction = DEFAULT_TEXT_DIRECTION,
  isolateBidi = true,
  animation,
  className,
  style,
}) => {
  const variantStyles = getVariantStyles(variant, color);

  const mergedStyle: CSSProperties = {
    display: "inline",
    unicodeBidi: "isolate",
    ...variantStyles,
    ...(fontWeight !== undefined ? { fontWeight } : {}),
    ...style,
  };

  return (
    <mark
      dir={direction}
      className={className}
      style={mergedStyle}
      data-lt-highlight={variant}
      data-lt-animation={animation?.preset ?? "none"}
    >
      {renderHighlightContent(children, direction, isolateBidi)}
    </mark>
  );
};
