import React, { type CSSProperties, type ReactNode } from "react";
import {
  DEFAULT_TEXT_DIRECTION,
  SPACING,
  type BorderWidthKey,
  type RadiusKey,
  type SpacingKey,
  type TextDirection,
} from "../../brand";
import type { SemanticTextColor, TextAlignment } from "../../types";
import {
  resolveVisualColor,
  type VisualBorderColor,
  type VisualColorToken,
  type VisualSurfaceColor,
} from "../../utils";
import { PaperSurface, type PaperSurfaceElevation } from "../backgrounds";
import { Divider } from "../shapes";
import {
  BodyText,
  SourceText,
  SupportingText,
} from "../typography";

export interface QuoteCardProps {
  /** Quote body content — strings render via `BodyText` (`emphasis`), JSX renders directly */
  readonly children: ReactNode;
  /** Optional speaker or attribution name */
  readonly author?: string;
  /** Optional context or source label */
  readonly source?: string;
  /** Accent color for the decorative editorial quotation mark */
  readonly accentColor?: VisualColorToken;
  /** Surface fill token; defaults to `"surfaceElevated"` (`#FBF7EC`) */
  readonly surface?: VisualSurfaceColor;
  readonly borderColor?: VisualBorderColor;
  readonly borderWidth?: BorderWidthKey | number | "none";
  readonly elevation?: PaperSurfaceElevation;
  readonly padding?: SpacingKey | number;
  readonly radius?: RadiusKey | number;
  readonly align?: TextAlignment;
  readonly direction?: TextDirection;
  readonly textureIntensity?: number;
  readonly className?: string;
  readonly style?: CSSProperties;
}

/**
 * Editorial pull-quote card with a crisp vector quotation mark, brand paper
 * surface, and RTL/LTR typography alignment.
 */
export const QuoteCard: React.FC<QuoteCardProps> = ({
  children,
  author,
  source,
  accentColor = "accent",
  surface = "surfaceElevated",
  borderColor = "medium",
  borderWidth = "regular",
  elevation = "crisp",
  padding = 6,
  radius = "md",
  align = "start",
  direction = DEFAULT_TEXT_DIRECTION,
  textureIntensity = 0.16,
  className,
  style,
}) => {
  const isInverse = surface === "inverse" || surface === "ink";
  const quoteColor: SemanticTextColor = isInverse ? "onDark" : "primary";
  const metaColor: SemanticTextColor = isInverse ? "onDark" : "muted";

  const alignItems =
    align === "center"
      ? "center"
      : align === "end"
        ? "flex-end"
        : align === "left"
          ? direction === "rtl"
            ? "flex-end"
            : "flex-start"
          : align === "right"
            ? direction === "rtl"
              ? "flex-start"
              : "flex-end"
            : "flex-start";

  return (
    <PaperSurface
      color={surface}
      padding={padding}
      radius={radius}
      borderWidth={borderWidth}
      borderColor={borderColor}
      elevation={elevation}
      textureIntensity={textureIntensity}
      direction={direction}
      className={className}
      style={style}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems,
          gap: SPACING[3],
        }}
        data-lt-component="QuoteCard"
      >
        {/* Crisp vector editorial quote glyph */}
        <svg
          width={36}
          height={26}
          viewBox="0 0 36 26"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          style={{
            display: "block",
            flexShrink: 0,
            transform: direction === "rtl" ? "scaleX(-1)" : undefined,
          }}
        >
          <path
            d="M0 14.5C0 6.5 5.4 1.6 13.8 0L15.6 4.4C10.8 5.8 8.3 8.5 7.9 12.2H14.5V26H0V14.5ZM21 14.5C21 6.5 26.4 1.6 34.8 0L36 4.4C31.3 5.8 28.8 8.5 28.4 12.2H35V26H21V14.5Z"
            fill={resolveVisualColor(accentColor)}
          />
        </svg>

        {typeof children === "string" ? (
          <BodyText
            variant="emphasis"
            direction={direction}
            align={align}
            color={quoteColor}
            fontSize={28}
            lineHeight={1.5}
            maxWidth="100%"
          >
            {children}
          </BodyText>
        ) : (
          children
        )}

        {author || source ? (
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: SPACING[2],
              paddingTop: SPACING[1],
            }}
          >
            <Divider
              color={isInverse ? "paper" : "subtle"}
              thickness="hairline"
            />
            {author ? (
              <SupportingText
                direction={direction}
                align={align}
                color={quoteColor}
                fontSize={22}
                maxWidth="100%"
              >
                {author}
              </SupportingText>
            ) : null}
            {source ? (
              <SourceText
                direction={direction}
                align={align}
                color={metaColor}
                fontSize={19}
                maxWidth="100%"
              >
                {source}
              </SourceText>
            ) : null}
          </div>
        ) : null}
      </div>
    </PaperSurface>
  );
};
