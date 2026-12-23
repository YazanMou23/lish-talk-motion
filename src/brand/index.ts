/**
 * LISH.TALK Brand Foundation — Public API
 *
 * Single predictable entry point for all brand tokens across components,
 * scenes, and compositions.
 */

export {
  BRAND_ALPHA_COLORS,
  BRAND_COLORS,
  SEMANTIC_COLORS,
  type BrandColorKey,
  type BrandColorValue,
  type SemanticColors,
} from "./colors";

export {
  DEFAULT_TEXT_DIRECTION,
  FONT_FAMILIES,
  FONT_LOADING_CONFIG,
  FONT_STACKS,
  FONT_WEIGHTS,
  TEXT_DIRECTION,
  TYPOGRAPHY_ROLES,
  type FontFamilyKey,
  type FontFileFormat,
  type FontStackKey,
  type FontWeightKey,
  type FontWeightValue,
  type LocalFontFaceDescriptor,
  type TextDirection,
  type TypographyRoleKey,
  type TypographyRoleToken,
} from "./typography";

export {
  EXPECTED_LOCAL_FONT_MANIFEST,
  REGISTERED_LOCAL_FONTS,
  getFontLoadingSnapshot,
  loadRegisteredBrandFonts,
  useBrandFonts,
  type ExpectedFontFileSpec,
  type FontLoadState,
  type FontLoadingSnapshot,
} from "./fonts";

export {
  BORDER_WIDTHS,
  LAYOUT_PROFILES,
  PRIMARY_LAYOUT_PROFILE,
  RADII,
  SPACING,
  Z_INDEX,
  getLayoutProfile,
  type BorderWidthKey,
  type LayoutProfile,
  type LayoutProfileId,
  type RadiusKey,
  type ReservedLogoArea,
  type SafeAreaInsets,
  type SpacingKey,
  type SpacingValue,
  type ZIndexKey,
} from "./layout";

export {
  LOGO_SPEC,
  getLogoPlacement,
  type LogoPlacementSpec,
} from "./logo";

import { BRAND_ALPHA_COLORS, BRAND_COLORS, SEMANTIC_COLORS } from "./colors";
import {
  BORDER_WIDTHS,
  LAYOUT_PROFILES,
  PRIMARY_LAYOUT_PROFILE,
  RADII,
  SPACING,
  Z_INDEX,
} from "./layout";
import { LOGO_SPEC } from "./logo";
import {
  DEFAULT_TEXT_DIRECTION,
  FONT_FAMILIES,
  FONT_LOADING_CONFIG,
  FONT_STACKS,
  FONT_WEIGHTS,
  TYPOGRAPHY_ROLES,
} from "./typography";

/**
 * Unified LISH.TALK brand token registry for convenient single-object access.
 */
export const LISH_TALK_BRAND = {
  colors: BRAND_COLORS,
  alphaColors: BRAND_ALPHA_COLORS,
  semanticColors: SEMANTIC_COLORS,
  typography: {
    families: FONT_FAMILIES,
    stacks: FONT_STACKS,
    weights: FONT_WEIGHTS,
    roles: TYPOGRAPHY_ROLES,
    defaultDirection: DEFAULT_TEXT_DIRECTION,
    loading: FONT_LOADING_CONFIG,
  },
  layout: {
    spacing: SPACING,
    radii: RADII,
    borderWidths: BORDER_WIDTHS,
    zIndex: Z_INDEX,
    profiles: LAYOUT_PROFILES,
    primaryProfile: PRIMARY_LAYOUT_PROFILE,
  },
  logo: LOGO_SPEC,
} as const;
