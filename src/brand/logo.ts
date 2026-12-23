/**
 * LISH.TALK Brand Logo Specification
 *
 * Defines placement, safe margins, sizing bounds, and aspect-ratio rules for
 * the brand mark across every video format profile.
 *
 * IMPORTANT: The real logo asset is not present in `public/logo/` yet.
 * Do not substitute a fake image or permanent placeholder graphic.
 */

import { BRAND_COLORS } from "./colors";
import { LAYOUT_PROFILES, LayoutProfileId, SPACING, Z_INDEX } from "./layout";

export interface LogoPlacementSpec {
  readonly alignment: "top-right";
  readonly top: number;
  readonly right: number;
  readonly maxWidth: number;
  readonly maxHeight: number;
  readonly clearSpace: number;
  readonly zIndex: number;
  readonly preserveAspectRatio: true;
  readonly objectFit: "contain";
  readonly allowStretch: false;
  readonly allowDistortion: false;
}

const createLogoPlacement = (
  profileId: LayoutProfileId,
  maxWidth: number,
  maxHeight: number,
): LogoPlacementSpec => {
  const profile = LAYOUT_PROFILES[profileId];

  return {
    alignment: "top-right",
    top: profile.safeArea.top,
    right: profile.safeArea.right,
    maxWidth,
    maxHeight,
    clearSpace: SPACING[6], // 24px minimum protective clear space around the logo
    zIndex: Z_INDEX.logo,
    preserveAspectRatio: true,
    objectFit: "contain",
    allowStretch: false,
    allowDistortion: false,
  };
};

export const LOGO_SPEC = {
  alignment: {
    horizontal: "right",
    vertical: "top",
    anchor: "top-right",
  },
  integrity: {
    preserveAspectRatio: true,
    objectFit: "contain",
    allowStretch: false,
    allowDistortion: false,
  },
  brandColor: BRAND_COLORS.logoOrange,
  asset: {
    status: "pending" as const,
    expectedDirectory: "public/logo" as const,
  },
  placements: {
    vertical: createLogoPlacement(
      "vertical",
      LAYOUT_PROFILES.vertical.logoArea.width,
      LAYOUT_PROFILES.vertical.logoArea.height,
    ),
    landscape: createLogoPlacement(
      "landscape",
      LAYOUT_PROFILES.landscape.logoArea.width,
      LAYOUT_PROFILES.landscape.logoArea.height,
    ),
    square: createLogoPlacement(
      "square",
      LAYOUT_PROFILES.square.logoArea.width,
      LAYOUT_PROFILES.square.logoArea.height,
    ),
  },
} as const;

export const getLogoPlacement = (
  profileId: LayoutProfileId,
): LogoPlacementSpec => {
  return LOGO_SPEC.placements[profileId];
};
