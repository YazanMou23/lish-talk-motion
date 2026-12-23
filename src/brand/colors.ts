/**
 * LISH.TALK Brand Color Palette
 *
 * Exact, immutable brand hex tokens and semantic color mappings.
 * All components and scenes should import colors from `src/brand`
 * rather than hardcoding hex values.
 */

export const BRAND_COLORS = {
  /** Warm editorial paper canvas — primary background */
  paper: "#EFE6D2",
  /** Deep charcoal ink — primary text and structural lines */
  ink: "#161412",
  /** Editorial crimson red — primary emphasis, hooks, and alerts */
  accentRed: "#D63A2F",
  /** LISH.TALK signature orange — reserved for brand logo and identity marks */
  logoOrange: "#FE7912",
  /** Elevated light paper — cards, callout surfaces, and layered panels */
  paperLight: "#F7F1E1",
  /** Brightest paper tint — high-contrast cards, badges, and subtle highlights */
  paperLighter: "#FBF7EC",
} as const;

export type BrandColorKey = keyof typeof BRAND_COLORS;
export type BrandColorValue = (typeof BRAND_COLORS)[BrandColorKey];

/**
 * Pure alpha derivations of `BRAND_COLORS.ink` (#161412) and `BRAND_COLORS.paper` (#EFE6D2)
 * for subtle hairlines, muted metadata, and soft surface separation without introducing off-brand hues.
 */
export const BRAND_ALPHA_COLORS = {
  inkMuted: "rgba(22, 20, 18, 0.72)",
  inkSubtle: "rgba(22, 20, 18, 0.56)",
  inkBorder: "rgba(22, 20, 18, 0.16)",
  inkBorderStrong: "rgba(22, 20, 18, 0.32)",
  inkScrim: "rgba(22, 20, 18, 0.08)",
  paperTranslucent: "rgba(239, 230, 210, 0.88)",
} as const;

/**
 * Semantic color roles mapped to the official LISH.TALK palette.
 */
export const SEMANTIC_COLORS = {
  background: {
    canvas: BRAND_COLORS.paper,
    surface: BRAND_COLORS.paperLight,
    surfaceElevated: BRAND_COLORS.paperLighter,
    inverse: BRAND_COLORS.ink,
    accent: BRAND_COLORS.accentRed,
  },
  text: {
    primary: BRAND_COLORS.ink,
    secondary: BRAND_ALPHA_COLORS.inkMuted,
    muted: BRAND_ALPHA_COLORS.inkSubtle,
    accent: BRAND_COLORS.accentRed,
    onDark: BRAND_COLORS.paperLighter,
    onAccent: BRAND_COLORS.paperLighter,
  },
  border: {
    subtle: BRAND_ALPHA_COLORS.inkBorder,
    medium: BRAND_ALPHA_COLORS.inkBorderStrong,
    strong: BRAND_COLORS.ink,
    accent: BRAND_COLORS.accentRed,
  },
  brand: {
    logo: BRAND_COLORS.logoOrange,
    accent: BRAND_COLORS.accentRed,
    paper: BRAND_COLORS.paper,
    ink: BRAND_COLORS.ink,
  },
} as const;

export type SemanticColors = typeof SEMANTIC_COLORS;
