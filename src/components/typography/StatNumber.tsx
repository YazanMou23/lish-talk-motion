import React, { type CSSProperties } from "react";
import {
  DEFAULT_TEXT_DIRECTION,
  TYPOGRAPHY_ROLES,
  type FontWeightValue,
  type TextDirection,
} from "../../brand";
import type {
  EntranceAnimationProps,
  NumeralSystem,
  SemanticTextColor,
  TextAlignment,
  TypographyElementTag,
} from "../../types";
import { formatNumeral, resolveTextAlign } from "../../utils";
import { resolveSemanticTextColor } from "./resolveColor";

export interface StatNumberProps {
  /** Numeric or formatted stat value (alternative to `children`) */
  readonly value?: string | number;
  /** Optional children alternative when passing formatted content directly */
  readonly children?: string | number;
  /** Optional prefix (e.g. `"+"`, `"€"`) */
  readonly prefix?: string;
  /** Optional suffix or unit (e.g. `"%"`, `"يوماً"`) */
  readonly suffix?: string;
  /** Selects Cairo 900 (`hero`) or Cairo 800 (`figure`) */
  readonly variant?: "hero" | "figure";
  /** Numeral conversion mode; defaults to `"preserve"` */
  readonly numeralSystem?: NumeralSystem;
  readonly as?: TypographyElementTag;
  readonly direction?: TextDirection;
  readonly align?: TextAlignment;
  readonly color?: SemanticTextColor;
  readonly fontSize?: number;
  readonly fontWeight?: FontWeightValue;
  readonly lineHeight?: number;
  readonly maxWidth?: number | string;
  /** Forward-compatible entrance animation props (static in Phase 3) */
  readonly animation?: EntranceAnimationProps;
  readonly className?: string;
  readonly style?: CSSProperties;
}

/**
 * Large statistic and numeric focal point (`TYPOGRAPHY_ROLES.statHero` / `statFigure` — Cairo 900/800).
 * Uses `tabular-nums` and safe bidi isolation so signs, colons, and units never reorder.
 */
export const StatNumber: React.FC<StatNumberProps> = ({
  value,
  children,
  prefix,
  suffix,
  variant = "hero",
  numeralSystem = "preserve",
  as = "div",
  direction = DEFAULT_TEXT_DIRECTION,
  align = "start",
  color = "accent",
  fontSize,
  fontWeight,
  lineHeight,
  maxWidth,
  animation,
  className,
  style,
}) => {
  const roleKey = variant === "hero" ? "statHero" : "statFigure";
  const roleToken = TYPOGRAPHY_ROLES[roleKey];
  const defaultFontSize = variant === "hero" ? 104 : 74;
  const Component = as;
  const resolvedAlign = resolveTextAlign(align, direction);

  const rawValue = value ?? children ?? "";
  const formattedValue = formatNumeral(rawValue, numeralSystem);

  const computedStyle: CSSProperties = {
    margin: 0,
    fontFamily: roleToken.fontFamily,
    fontWeight: fontWeight ?? roleToken.fontWeight,
    fontSize: fontSize ?? defaultFontSize,
    lineHeight: lineHeight ?? roleToken.lineHeight,
    letterSpacing: roleToken.letterSpacing,
    fontVariantNumeric: "tabular-nums",
    color: resolveSemanticTextColor(color),
    direction,
    textAlign: resolvedAlign,
    unicodeBidi: "isolate",
    ...(maxWidth !== undefined ? { maxWidth, width: "100%" } : {}),
    ...style,
  };

  const hasSymbolicAffix =
    (prefix !== undefined && /^[+\-€$%#]+$/.test(prefix.trim())) ||
    (suffix !== undefined && /^[+%€$°]+$/.test(suffix.trim()));

  return (
    <Component
      dir={direction}
      className={className}
      style={computedStyle}
      data-lt-role={roleKey}
      data-lt-animation={animation?.preset ?? "none"}
    >
      {hasSymbolicAffix ? (
        <bdi dir="ltr" style={{ unicodeBidi: "isolate" }}>
          {prefix ?? ""}
          {formattedValue}
          {suffix ?? ""}
        </bdi>
      ) : (
        <>
          {prefix ? <span>{prefix} </span> : null}
          <bdi dir="ltr" style={{ unicodeBidi: "isolate" }}>
            {formattedValue}
          </bdi>
          {suffix ? <span> {suffix}</span> : null}
        </>
      )}
    </Component>
  );
};
