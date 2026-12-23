import { BRAND_COLORS, SEMANTIC_COLORS, type BrandColorKey } from "../../brand";
import type { SemanticTextColor } from "../../types";

const BRAND_COLOR_KEYS: ReadonlySet<string> = new Set(
  Object.keys(BRAND_COLORS),
);

/**
 * Resolves a semantic text color token into an exact LISH.TALK brand color value.
 */
export const resolveSemanticTextColor = (
  color: SemanticTextColor = "primary",
): string => {
  switch (color) {
    case "primary":
      return SEMANTIC_COLORS.text.primary;
    case "secondary":
      return SEMANTIC_COLORS.text.secondary;
    case "muted":
      return SEMANTIC_COLORS.text.muted;
    case "accent":
      return SEMANTIC_COLORS.text.accent;
    case "onDark":
      return SEMANTIC_COLORS.text.onDark;
    case "onAccent":
      return SEMANTIC_COLORS.text.onAccent;
    case "logo":
      return SEMANTIC_COLORS.brand.logo;
    default:
      if (BRAND_COLOR_KEYS.has(color)) {
        return BRAND_COLORS[color as BrandColorKey];
      }
      return SEMANTIC_COLORS.text.primary;
  }
};
