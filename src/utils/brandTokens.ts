/**
 * Brand Token Resolvers for Visual Components
 *
 * Centralizes resolution of semantic color, spacing, radius, border width, and
 * z-index tokens so visual components never duplicate raw values from `src/brand`.
 */

import {
  BORDER_WIDTHS,
  BRAND_COLORS,
  RADII,
  SEMANTIC_COLORS,
  SPACING,
  Z_INDEX,
  type BorderWidthKey,
  type BrandColorKey,
  type RadiusKey,
  type SpacingKey,
  type ZIndexKey,
} from "../brand";

const BRAND_COLOR_KEYS: ReadonlySet<string> = new Set(
  Object.keys(BRAND_COLORS),
);

export type VisualSurfaceColor =
  | "canvas"
  | "surface"
  | "surfaceElevated"
  | "inverse"
  | "accent"
  | "transparent"
  | BrandColorKey;

export type VisualBorderColor =
  | "subtle"
  | "medium"
  | "strong"
  | "accent"
  | "transparent"
  | BrandColorKey;

export type VisualColorToken =
  | VisualSurfaceColor
  | VisualBorderColor
  | "primary"
  | "secondary"
  | "muted"
  | "onDark"
  | "onAccent"
  | "logo";

export const resolveSurfaceColor = (
  color: VisualSurfaceColor = "canvas",
): string => {
  switch (color) {
    case "canvas":
      return SEMANTIC_COLORS.background.canvas;
    case "surface":
      return SEMANTIC_COLORS.background.surface;
    case "surfaceElevated":
      return SEMANTIC_COLORS.background.surfaceElevated;
    case "inverse":
      return SEMANTIC_COLORS.background.inverse;
    case "accent":
      return SEMANTIC_COLORS.background.accent;
    case "transparent":
      return "transparent";
    default:
      if (BRAND_COLOR_KEYS.has(color)) {
        return BRAND_COLORS[color as BrandColorKey];
      }
      return SEMANTIC_COLORS.background.canvas;
  }
};

export const resolveBorderColor = (
  color: VisualBorderColor = "subtle",
): string => {
  switch (color) {
    case "subtle":
      return SEMANTIC_COLORS.border.subtle;
    case "medium":
      return SEMANTIC_COLORS.border.medium;
    case "strong":
      return SEMANTIC_COLORS.border.strong;
    case "accent":
      return SEMANTIC_COLORS.border.accent;
    case "transparent":
      return "transparent";
    default:
      if (BRAND_COLOR_KEYS.has(color)) {
        return BRAND_COLORS[color as BrandColorKey];
      }
      return SEMANTIC_COLORS.border.subtle;
  }
};

export const resolveVisualColor = (
  color: VisualColorToken = "primary",
): string => {
  switch (color) {
    case "primary":
      return SEMANTIC_COLORS.text.primary;
    case "secondary":
      return SEMANTIC_COLORS.text.secondary;
    case "muted":
      return SEMANTIC_COLORS.text.muted;
    case "onDark":
      return SEMANTIC_COLORS.text.onDark;
    case "onAccent":
      return SEMANTIC_COLORS.text.onAccent;
    case "logo":
      return SEMANTIC_COLORS.brand.logo;
    case "subtle":
      return SEMANTIC_COLORS.border.subtle;
    case "medium":
      return SEMANTIC_COLORS.border.medium;
    case "strong":
      return SEMANTIC_COLORS.border.strong;
    case "canvas":
      return SEMANTIC_COLORS.background.canvas;
    case "surface":
      return SEMANTIC_COLORS.background.surface;
    case "surfaceElevated":
      return SEMANTIC_COLORS.background.surfaceElevated;
    case "inverse":
      return SEMANTIC_COLORS.background.inverse;
    case "accent":
      return SEMANTIC_COLORS.brand.accent;
    case "transparent":
      return "transparent";
    default:
      if (BRAND_COLOR_KEYS.has(color)) {
        return BRAND_COLORS[color as BrandColorKey];
      }
      return SEMANTIC_COLORS.text.primary;
  }
};

export const resolveSpacing = (value: SpacingKey | number): number => {
  if (typeof value === "number" && value in SPACING) {
    return SPACING[value as SpacingKey];
  }
  return value;
};

export const resolveRadius = (value: RadiusKey | number): number => {
  if (typeof value === "string") {
    return RADII[value];
  }
  return value;
};

export const resolveBorderWidth = (
  value: BorderWidthKey | number | "none",
): number => {
  if (value === "none") return 0;
  if (typeof value === "string") {
    return BORDER_WIDTHS[value];
  }
  return value;
};

export const resolveZIndex = (value: ZIndexKey | number): number => {
  if (typeof value === "string") {
    return Z_INDEX[value];
  }
  return value;
};
