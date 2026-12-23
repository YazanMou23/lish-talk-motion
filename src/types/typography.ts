/**
 * Shared Typography & Kinetic-Readiness Types for LISH.TALK
 */

import type { CSSProperties, ReactNode } from "react";
import type {
  BrandColorKey,
  FontWeightValue,
  TextDirection,
} from "../brand";

/**
 * Semantic color tokens allowed on LISH.TALK typography components.
 * Maps cleanly to `SEMANTIC_COLORS.text`, `SEMANTIC_COLORS.brand`, or `BRAND_COLORS`.
 */
export type SemanticTextColor =
  | "primary"
  | "secondary"
  | "muted"
  | "accent"
  | "onDark"
  | "onAccent"
  | "logo"
  | BrandColorKey;

/**
 * Logical and physical alignment options.
 * `"start"` aligns right in RTL and left in LTR.
 */
export type TextAlignment = "start" | "end" | "right" | "left" | "center";

export type NumeralSystem = "preserve" | "western" | "arabic-indic";

export type HighlightVariant = "marker" | "accent" | "underline" | "pill";

/**
 * Future-ready entrance animation presets.
 * NOTE: The motion engine is NOT active in Phase 3; components render statically
 * while accepting these typed props for forward compatibility.
 */
export type EntranceAnimationPreset =
  | "none"
  | "fade"
  | "slide-up"
  | "slide-right"
  | "scale";

export interface EntranceAnimationProps {
  /** Planned entrance motion preset (renders statically in Phase 3) */
  readonly preset?: EntranceAnimationPreset;
  /** Planned frame offset for future animation engine */
  readonly startFrame?: number;
  /** Planned duration in frames for future animation engine */
  readonly durationInFrames?: number;
  /** Disables animation for static rendering (defaults to true in Phase 3) */
  readonly disabled?: boolean;
}

export interface WordEmphasisConfig {
  /** Whole words or phrases to emphasize using HighlightText */
  readonly phrases: readonly string[];
  /** Visual highlight treatment */
  readonly variant?: HighlightVariant;
  /** Optional semantic color override for highlighted text */
  readonly color?: SemanticTextColor;
}

export type TypographyElementTag =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "p"
  | "span"
  | "div"
  | "cite"
  | "small";

export interface BaseTypographyProps {
  readonly children: ReactNode;
  /** HTML element tag override */
  readonly as?: TypographyElementTag;
  /** Text direction; defaults to Arabic-first RTL (`"rtl"`) */
  readonly direction?: TextDirection;
  /** Logical or physical alignment; defaults to `"start"` (right in RTL) */
  readonly align?: TextAlignment;
  /** Semantic brand text color token */
  readonly color?: SemanticTextColor;
  /** Optional font size override in pixels */
  readonly fontSize?: number;
  /** Optional font weight override */
  readonly fontWeight?: FontWeightValue;
  /** Optional unitless line height override */
  readonly lineHeight?: number;
  /** Optional max width (px or CSS string); defaults to profile contentWidth when appropriate */
  readonly maxWidth?: number | string;
  /** Isolates embedded Latin/English segments with `<bdi dir="ltr">` inside RTL text */
  readonly isolateBidi?: boolean;
  /** Optional phrase/word emphasis configuration (kinetic-ready) */
  readonly emphasis?: WordEmphasisConfig;
  /** Optional entrance animation props (static no-op in Phase 3) */
  readonly animation?: EntranceAnimationProps;
  readonly className?: string;
  readonly style?: CSSProperties;
}
