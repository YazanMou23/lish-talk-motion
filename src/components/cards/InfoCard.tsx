import React, { type CSSProperties, type ReactNode } from "react";
import {
  BORDER_WIDTHS,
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
import {
  BodyText,
  SourceText,
  Subheadline,
  SupportingText,
} from "../typography";

export interface InfoCardProps {
  /** Optional eyebrow / category tag above the title */
  readonly eyebrow?: string;
  /** Optional card title rendered with `Subheadline` */
  readonly title?: string;
  /** Optional footer or citation note rendered with `SourceText` */
  readonly footer?: string;
  /** Primary card content — string values render via `BodyText`, JSX renders directly */
  readonly children?: ReactNode;
  /** Displays a logical start-edge accent bar (right in RTL, left in LTR) */
  readonly accentBar?: boolean;
  readonly accentColor?: VisualColorToken;
  /** Surface fill token; defaults to `"surface"` (`#F7F1E1`) */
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
 * Structured editorial information card combining `PaperSurface` with
 * LISH.TALK typography primitives and RTL-aware accent framing.
 */
export const InfoCard: React.FC<InfoCardProps> = ({
  eyebrow,
  title,
  footer,
  children,
  accentBar = true,
  accentColor = "accent",
  surface = "surface",
  borderColor = "subtle",
  borderWidth = "regular",
  elevation = "subtle",
  padding = 6,
  radius = "md",
  align = "start",
  direction = DEFAULT_TEXT_DIRECTION,
  textureIntensity = 0.16,
  className,
  style,
}) => {
  const isInverse = surface === "inverse" || surface === "ink";
  const primaryTextColor: SemanticTextColor = isInverse ? "onDark" : "primary";
  const secondaryTextColor: SemanticTextColor = isInverse
    ? "onDark"
    : "secondary";
  const eyebrowColor: SemanticTextColor =
    accentColor === "accent" || accentColor === "accentRed"
      ? "accent"
      : primaryTextColor;

  const accentBorderStyle: CSSProperties = accentBar
    ? direction === "rtl"
      ? {
          borderRight: `${BORDER_WIDTHS.accentBar}px solid ${resolveVisualColor(accentColor)}`,
        }
      : {
          borderLeft: `${BORDER_WIDTHS.accentBar}px solid ${resolveVisualColor(accentColor)}`,
        }
    : {};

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
      style={{
        ...accentBorderStyle,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: SPACING[3],
        }}
        data-lt-component="InfoCard"
      >
        {eyebrow ? (
          <SupportingText
            direction={direction}
            align={align}
            color={eyebrowColor}
            fontSize={22}
            maxWidth="100%"
          >
            {eyebrow}
          </SupportingText>
        ) : null}

        {title ? (
          <Subheadline
            direction={direction}
            align={align}
            color={primaryTextColor}
            fontSize={34}
            maxWidth="100%"
          >
            {title}
          </Subheadline>
        ) : null}

        {typeof children === "string" ? (
          <BodyText
            direction={direction}
            align={align}
            color={secondaryTextColor}
            fontSize={28}
            maxWidth="100%"
          >
            {children}
          </BodyText>
        ) : (
          children
        )}

        {footer ? (
          <div style={{ paddingTop: SPACING[2] }}>
            <SourceText
              direction={direction}
              align={align}
              color={isInverse ? "onDark" : "muted"}
              fontSize={20}
              maxWidth="100%"
            >
              {footer}
            </SourceText>
          </div>
        ) : null}
      </div>
    </PaperSurface>
  );
};
