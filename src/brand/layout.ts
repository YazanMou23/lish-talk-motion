/**
 * LISH.TALK Spacing, Safe Areas & Video Layout Profiles
 *
 * Centralizes all spacing tokens, format dimensions, outer safe margins,
 * reserved top-right logo zones, bottom caption/UI safe areas, and derived
 * content widths so values are never duplicated across scenes or components.
 */

/**
 * Base 8px spacing scale (in pixels) for motion canvas layouts.
 */
export const SPACING = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  18: 72,
  20: 80,
  24: 96,
  28: 112,
  30: 120,
  32: 128,
  40: 160,
} as const;

export type SpacingKey = keyof typeof SPACING;
export type SpacingValue = (typeof SPACING)[SpacingKey];

export const RADII = {
  none: 0,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  pill: 9999,
} as const;

export type RadiusKey = keyof typeof RADII;

export const BORDER_WIDTHS = {
  hairline: 1,
  regular: 2,
  medium: 3,
  thick: 4,
  accentBar: 8,
} as const;

export type BorderWidthKey = keyof typeof BORDER_WIDTHS;

export const Z_INDEX = {
  background: 0,
  texture: 10,
  shapes: 20,
  content: 30,
  overlay: 40,
  logo: 50,
  captions: 60,
} as const;

export type ZIndexKey = keyof typeof Z_INDEX;

export interface SafeAreaInsets {
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly left: number;
}

export interface ReservedLogoArea {
  /** Reserved horizontal footprint from the right safe edge */
  readonly width: number;
  /** Reserved vertical height for the top-right brand mark */
  readonly height: number;
  /** Minimum clearance below the reserved logo band before primary content begins */
  readonly gapBelow: number;
  /** Total top offset (safeArea.top + height + gapBelow) for content clearing the logo band */
  readonly contentTopOffset: number;
}

export type LayoutProfileId = "vertical" | "landscape" | "square";

export interface LayoutProfile {
  readonly id: LayoutProfileId;
  readonly name: string;
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: string;
  readonly orientation: "portrait" | "landscape" | "square";
  readonly intendedUse: string;
  readonly safeArea: SafeAreaInsets;
  /** Primary horizontal content width derived from width - safeArea.left - safeArea.right */
  readonly contentWidth: number;
  /** Full vertical safe span derived from height - safeArea.top - safeArea.bottom */
  readonly safeHeight: number;
  /** Vertical space reserved for primary content below the logo area and above bottom overlays */
  readonly primaryContentHeight: number;
  /** Reserved top-right zone for the LISH.TALK logo */
  readonly logoArea: ReservedLogoArea;
  /** Explicit bottom clearance reserved for captions and platform UI overlays */
  readonly bottomSafeArea: number;
}

const createLayoutProfile = (config: {
  id: LayoutProfileId;
  name: string;
  width: number;
  height: number;
  aspectRatio: string;
  orientation: "portrait" | "landscape" | "square";
  intendedUse: string;
  safeArea: SafeAreaInsets;
  logoAreaWidth: number;
  logoAreaHeight: number;
  logoGapBelow: number;
}): LayoutProfile => {
  const contentWidth =
    config.width - config.safeArea.left - config.safeArea.right;
  const safeHeight =
    config.height - config.safeArea.top - config.safeArea.bottom;
  const contentTopOffset =
    config.safeArea.top + config.logoAreaHeight + config.logoGapBelow;
  const primaryContentHeight =
    config.height - contentTopOffset - config.safeArea.bottom;

  return {
    id: config.id,
    name: config.name,
    width: config.width,
    height: config.height,
    aspectRatio: config.aspectRatio,
    orientation: config.orientation,
    intendedUse: config.intendedUse,
    safeArea: config.safeArea,
    contentWidth,
    safeHeight,
    primaryContentHeight,
    logoArea: {
      width: config.logoAreaWidth,
      height: config.logoAreaHeight,
      gapBelow: config.logoGapBelow,
      contentTopOffset,
    },
    bottomSafeArea: config.safeArea.bottom,
  };
};

/**
 * Standardized video format profiles for LISH.TALK.
 *
 * - `vertical` (1080x1920): Primary format for Reels, TikTok, and YouTube Shorts.
 * - `landscape` (1920x1080): Widescreen format for YouTube explainers and presentations.
 * - `square` (1080x1080): Social feed format for Instagram, LinkedIn, and X posts.
 */
export const LAYOUT_PROFILES: Readonly<Record<LayoutProfileId, LayoutProfile>> =
  {
    vertical: createLayoutProfile({
      id: "vertical",
      name: "Vertical (9:16)",
      width: 1080,
      height: 1920,
      aspectRatio: "9:16",
      orientation: "portrait",
      intendedUse:
        "Primary LISH.TALK short-form format for Instagram Reels, TikTok, and YouTube Shorts. Reserves generous bottom clearance for captions and platform UI overlays, plus a dedicated top-right logo band.",
      safeArea: {
        top: SPACING[24], // 96px — clears mobile status bars and top platform chrome
        right: SPACING[20], // 80px — consistent outer horizontal margin
        bottom: 320, // 320px — clears captions, descriptions, and social UI controls
        left: SPACING[20], // 80px — consistent outer horizontal margin (contentWidth = 920px)
      },
      logoAreaWidth: 200,
      logoAreaHeight: SPACING[18], // 72px
      logoGapBelow: SPACING[10], // 40px -> contentTopOffset = 208px
    }),
    landscape: createLayoutProfile({
      id: "landscape",
      name: "Landscape (16:9)",
      width: 1920,
      height: 1080,
      aspectRatio: "16:9",
      orientation: "landscape",
      intendedUse:
        "Widescreen format for YouTube episodes, long-form explainers, and desktop presentations.",
      safeArea: {
        top: SPACING[18], // 72px
        right: SPACING[24], // 96px
        bottom: SPACING[30], // 120px — clears subtitles and player controls
        left: SPACING[24], // 96px (contentWidth = 1728px)
      },
      logoAreaWidth: 220,
      logoAreaHeight: SPACING[18], // 72px
      logoGapBelow: SPACING[8], // 32px -> contentTopOffset = 176px
    }),
    square: createLayoutProfile({
      id: "square",
      name: "Square (1:1)",
      width: 1080,
      height: 1080,
      aspectRatio: "1:1",
      orientation: "square",
      intendedUse:
        "Feed-native square format for Instagram feed posts, LinkedIn explainers, and social clips.",
      safeArea: {
        top: SPACING[18], // 72px
        right: SPACING[18], // 72px
        bottom: SPACING[28], // 112px — clears feed captions and attribution bars
        left: SPACING[18], // 72px (contentWidth = 936px)
      },
      logoAreaWidth: 180,
      logoAreaHeight: SPACING[16], // 64px
      logoGapBelow: SPACING[8], // 32px -> contentTopOffset = 168px
    }),
  } as const;

export const PRIMARY_LAYOUT_PROFILE = LAYOUT_PROFILES.vertical;

export const getLayoutProfile = (id: LayoutProfileId): LayoutProfile => {
  return LAYOUT_PROFILES[id];
};
