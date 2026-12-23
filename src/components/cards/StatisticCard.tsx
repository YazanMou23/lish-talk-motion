import React, { type CSSProperties, type ReactNode } from "react";
import {
  DEFAULT_TEXT_DIRECTION,
  SPACING,
  type BorderWidthKey,
  type RadiusKey,
  type SpacingKey,
  type TextDirection,
} from "../../brand";
import type {
  NumeralSystem,
  SemanticTextColor,
  TextAlignment,
} from "../../types";
import type { VisualBorderColor, VisualSurfaceColor } from "../../utils";
import { PaperSurface, type PaperSurfaceElevation } from "../backgrounds";
import {
  SourceText,
  StatLabel,
  StatNumber,
  SupportingText,
} from "../typography";

export interface StatisticCardProps {
  /** Primary numeric or formatted statistic value */
  readonly value: string | number;
  /** Optional prefix (e.g. `"+"`, `"€"`) */
  readonly prefix?: string;
  /** Optional suffix or unit (e.g. `"%"`, `"يوماً"`) */
  readonly suffix?: string;
  /** Metric title rendered via `StatLabel` */
  readonly label: string;
  /** Optional short context line rendered via `SupportingText` */
  readonly description?: string;
  /** Optional citation note rendered via `SourceText` */
  readonly source?: string;
  /** Optional extra content below the metric */
  readonly children?: ReactNode;
  readonly statVariant?: "hero" | "figure";
  readonly statColor?: SemanticTextColor;
  readonly statSize?: number;
  readonly numeralSystem?: NumeralSystem;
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
 * Editorial infographic card pairing `StatNumber` and `StatLabel` on a
 * textured brand `PaperSurface`.
 */
export const StatisticCard: React.FC<StatisticCardProps> = ({
  value,
  prefix,
  suffix,
  label,
  description,
  source,
  children,
  statVariant = "hero",
  statColor = "accent",
  statSize,
  numeralSystem = "preserve",
  surface = "surfaceElevated",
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
  const labelColor: SemanticTextColor = isInverse ? "onDark" : "primary";
  const mutedColor: SemanticTextColor = isInverse ? "onDark" : "muted";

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
          gap: SPACING[2],
        }}
        data-lt-component="StatisticCard"
      >
        <StatNumber
          value={value}
          prefix={prefix}
          suffix={suffix}
          variant={statVariant}
          color={statColor}
          fontSize={statSize}
          numeralSystem={numeralSystem}
          direction={direction}
          align={align}
          maxWidth="100%"
        />

        <StatLabel
          direction={direction}
          align={align}
          color={labelColor}
          fontSize={26}
          maxWidth="100%"
        >
          {label}
        </StatLabel>

        {description ? (
          <SupportingText
            direction={direction}
            align={align}
            color={mutedColor}
            fontSize={21}
            maxWidth="100%"
          >
            {description}
          </SupportingText>
        ) : null}

        {children}

        {source ? (
          <div style={{ paddingTop: SPACING[1] }}>
            <SourceText
              direction={direction}
              align={align}
              color={mutedColor}
              fontSize={19}
              maxWidth="100%"
            >
              {source}
            </SourceText>
          </div>
        ) : null}
      </div>
    </PaperSurface>
  );
};
