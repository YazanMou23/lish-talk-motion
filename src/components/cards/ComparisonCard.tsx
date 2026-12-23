import React, { type CSSProperties, type ReactNode } from "react";
import {
  BORDER_WIDTHS,
  DEFAULT_TEXT_DIRECTION,
  RADII,
  SPACING,
  type BorderWidthKey,
  type RadiusKey,
  type SpacingKey,
  type TextDirection,
} from "../../brand";
import type { TextAlignment } from "../../types";
import {
  resolveBorderColor,
  resolveSurfaceColor,
  resolveVisualColor,
  type VisualBorderColor,
  type VisualColorToken,
  type VisualSurfaceColor,
} from "../../utils";
import { PaperSurface, type PaperSurfaceElevation } from "../backgrounds";
import { Divider } from "../shapes";
import { BodyText, Subheadline, SupportingText } from "../typography";

export interface ComparisonSide {
  /** Short category badge or header label (e.g. `"الخيار الأول"`) */
  readonly badge?: string;
  /** Column heading rendered via `Subheadline` */
  readonly title: string;
  /** Optional accent color for the badge/dot indicator */
  readonly accentColor?: VisualColorToken;
  /** Column content — strings render via `BodyText`, JSX renders directly */
  readonly content: ReactNode;
}

export interface ComparisonCardProps {
  /** Optional card header above the two comparison columns */
  readonly header?: string;
  /** First comparison column (right side in RTL, left side in LTR) */
  readonly primary: ComparisonSide;
  /** Second comparison column (left side in RTL, right side in LTR) */
  readonly secondary: ComparisonSide;
  /** Optional extra footer/note content via React children */
  readonly children?: ReactNode;
  /** Side-by-side (`"row"`) or stacked (`"column"`); defaults to `"row"` */
  readonly layout?: "row" | "column";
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

const ComparisonColumn: React.FC<{
  readonly side: ComparisonSide;
  readonly defaultAccent: VisualColorToken;
  readonly align: TextAlignment;
  readonly direction: TextDirection;
}> = ({ side, defaultAccent, align, direction }) => {
  const accent = side.accentColor ?? defaultAccent;

  return (
    <div
      style={{
        flex: 1,
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        gap: SPACING[2],
      }}
    >
      {side.badge ? (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            alignSelf:
              align === "center"
                ? "center"
                : align === "end"
                  ? "flex-end"
                  : "flex-start",
            gap: SPACING[2],
            backgroundColor: resolveSurfaceColor("surfaceElevated"),
            padding: `${SPACING[1]}px ${SPACING[3]}px`,
            borderRadius: RADII.pill,
            border: `${BORDER_WIDTHS.hairline}px solid ${resolveBorderColor("subtle")}`,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: SPACING[2],
              height: SPACING[2],
              borderRadius: RADII.pill,
              backgroundColor: resolveVisualColor(accent),
              flexShrink: 0,
            }}
          />
          <SupportingText
            direction={direction}
            align={align}
            color="primary"
            fontSize={20}
            maxWidth="100%"
          >
            {side.badge}
          </SupportingText>
        </div>
      ) : null}

      <Subheadline
        direction={direction}
        align={align}
        color="primary"
        fontSize={30}
        maxWidth="100%"
      >
        {side.title}
      </Subheadline>

      {typeof side.content === "string" ? (
        <BodyText
          direction={direction}
          align={align}
          color="secondary"
          fontSize={24}
          lineHeight={1.5}
          maxWidth="100%"
        >
          {side.content}
        </BodyText>
      ) : (
        side.content
      )}
    </div>
  );
};

/**
 * Two-part editorial comparison card supporting side-by-side (`row`) and
 * stacked (`column`) layouts in both RTL and LTR.
 */
export const ComparisonCard: React.FC<ComparisonCardProps> = ({
  header,
  primary,
  secondary,
  children,
  layout = "row",
  surface = "surface",
  borderColor = "medium",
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
  const isRow = layout === "row";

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
          gap: SPACING[4],
        }}
        data-lt-component="ComparisonCard"
      >
        {header ? (
          <SupportingText
            direction={direction}
            align={align}
            color="accent"
            fontSize={22}
            maxWidth="100%"
          >
            {header}
          </SupportingText>
        ) : null}

        <div
          style={{
            display: "flex",
            flexDirection: isRow ? "row" : "column",
            alignItems: "stretch",
            gap: SPACING[5],
          }}
        >
          <ComparisonColumn
            side={primary}
            defaultAccent="accent"
            align={align}
            direction={direction}
          />

          <Divider
            orientation={isRow ? "vertical" : "horizontal"}
            color="medium"
            thickness="hairline"
            variant="dashed"
          />

          <ComparisonColumn
            side={secondary}
            defaultAccent="ink"
            align={align}
            direction={direction}
          />
        </div>

        {children}
      </div>
    </PaperSurface>
  );
};
