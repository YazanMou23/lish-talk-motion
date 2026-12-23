/**
 * LISH.TALK Typography Tokens
 *
 * Defines font families, weights, fallback stacks, and semantic typographic roles.
 *
 * IMPORTANT: Local font files are not bundled in `public/fonts` yet.
 * Font loading is intentionally decoupled from these tokens so verified local
 * font files can be loaded separately once available.
 */

const ARABIC_SANS_FALLBACK = '"Segoe UI", "Tahoma", "Arial", sans-serif';

export const FONT_FAMILIES = {
  alexandria: {
    name: "Alexandria",
    stack: `"Alexandria", ${ARABIC_SANS_FALLBACK}`,
    weights: {
      extrabold: 800,
      bold: 700,
      medium: 500,
      regular: 400,
    },
    usage:
      "Primary hooks and major headlines (800), secondary headlines (700), and supporting text when available (500, 400).",
  },
  ibmPlexSansArabic: {
    name: "IBM Plex Sans Arabic",
    stack: `"IBM Plex Sans Arabic", ${ARABIC_SANS_FALLBACK}`,
    weights: {
      semibold: 600,
      medium: 500,
      regular: 400,
    },
    usage: "Explanatory copy, structured information, and source citations.",
  },
  cairo: {
    name: "Cairo",
    stack: `"Cairo", ${ARABIC_SANS_FALLBACK}`,
    weights: {
      black: 900,
      extrabold: 800,
      bold: 700,
    },
    usage: "High-impact statistics, numerical figures, and infographic emphasis.",
  },
} as const;

export type FontFamilyKey = keyof typeof FONT_FAMILIES;

/**
 * Semantic CSS font-family stacks ready for React inline styles or CSS variables.
 */
export const FONT_STACKS = {
  display: FONT_FAMILIES.alexandria.stack,
  body: FONT_FAMILIES.ibmPlexSansArabic.stack,
  numeric: FONT_FAMILIES.cairo.stack,
} as const;

export type FontStackKey = keyof typeof FONT_STACKS;

export const FONT_WEIGHTS = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
} as const;

export type FontWeightKey = keyof typeof FONT_WEIGHTS;
export type FontWeightValue = (typeof FONT_WEIGHTS)[FontWeightKey];

export const TEXT_DIRECTION = {
  rtl: "rtl",
  ltr: "ltr",
} as const;

export type TextDirection = (typeof TEXT_DIRECTION)[keyof typeof TEXT_DIRECTION];

export const DEFAULT_TEXT_DIRECTION: TextDirection = TEXT_DIRECTION.rtl;

export interface TypographyRoleToken {
  readonly fontFamily: string;
  readonly fontKey: FontFamilyKey;
  readonly fontWeight: FontWeightValue;
  readonly lineHeight: number;
  readonly letterSpacing: string;
  readonly description: string;
}

/**
 * Semantic typography roles defining family, weight, and rhythm defaults.
 * Exact font sizes can scale per video format profile in future typography primitives.
 */
export const TYPOGRAPHY_ROLES = {
  hook: {
    fontFamily: FONT_FAMILIES.alexandria.stack,
    fontKey: "alexandria",
    fontWeight: FONT_FAMILIES.alexandria.weights.extrabold,
    lineHeight: 1.15,
    letterSpacing: "0em",
    description: "Opening hook and highest-hierarchy statement.",
  },
  headline: {
    fontFamily: FONT_FAMILIES.alexandria.stack,
    fontKey: "alexandria",
    fontWeight: FONT_FAMILIES.alexandria.weights.extrabold,
    lineHeight: 1.2,
    letterSpacing: "0em",
    description: "Major scene headline.",
  },
  subheadline: {
    fontFamily: FONT_FAMILIES.alexandria.stack,
    fontKey: "alexandria",
    fontWeight: FONT_FAMILIES.alexandria.weights.bold,
    lineHeight: 1.28,
    letterSpacing: "0em",
    description: "Secondary headline and section title.",
  },
  supporting: {
    fontFamily: FONT_FAMILIES.alexandria.stack,
    fontKey: "alexandria",
    fontWeight: FONT_FAMILIES.alexandria.weights.medium,
    lineHeight: 1.4,
    letterSpacing: "0em",
    description: "Short supporting lead-in or eyebrow text.",
  },
  supportingRegular: {
    fontFamily: FONT_FAMILIES.alexandria.stack,
    fontKey: "alexandria",
    fontWeight: FONT_FAMILIES.alexandria.weights.regular,
    lineHeight: 1.45,
    letterSpacing: "0em",
    description: "Light supporting label when Alexandria 400 is available.",
  },
  bodyEmphasis: {
    fontFamily: FONT_FAMILIES.ibmPlexSansArabic.stack,
    fontKey: "ibmPlexSansArabic",
    fontWeight: FONT_FAMILIES.ibmPlexSansArabic.weights.semibold,
    lineHeight: 1.5,
    letterSpacing: "0em",
    description: "Highlighted explanatory copy and card headers.",
  },
  body: {
    fontFamily: FONT_FAMILIES.ibmPlexSansArabic.stack,
    fontKey: "ibmPlexSansArabic",
    fontWeight: FONT_FAMILIES.ibmPlexSansArabic.weights.medium,
    lineHeight: 1.55,
    letterSpacing: "0em",
    description: "Primary explanatory body text and structured information.",
  },
  bodyRegular: {
    fontFamily: FONT_FAMILIES.ibmPlexSansArabic.stack,
    fontKey: "ibmPlexSansArabic",
    fontWeight: FONT_FAMILIES.ibmPlexSansArabic.weights.regular,
    lineHeight: 1.6,
    letterSpacing: "0em",
    description: "Longer informational copy and secondary descriptions.",
  },
  source: {
    fontFamily: FONT_FAMILIES.ibmPlexSansArabic.stack,
    fontKey: "ibmPlexSansArabic",
    fontWeight: FONT_FAMILIES.ibmPlexSansArabic.weights.regular,
    lineHeight: 1.4,
    letterSpacing: "0em",
    description: "Citations, attribution footnotes, and source references.",
  },
  statHero: {
    fontFamily: FONT_FAMILIES.cairo.stack,
    fontKey: "cairo",
    fontWeight: FONT_FAMILIES.cairo.weights.black,
    lineHeight: 1.05,
    letterSpacing: "-0.01em",
    description: "Hero statistics and primary numeric focal points.",
  },
  statFigure: {
    fontFamily: FONT_FAMILIES.cairo.stack,
    fontKey: "cairo",
    fontWeight: FONT_FAMILIES.cairo.weights.extrabold,
    lineHeight: 1.1,
    letterSpacing: "-0.01em",
    description: "Data callouts, percentages, and comparison figures.",
  },
  statLabel: {
    fontFamily: FONT_FAMILIES.cairo.stack,
    fontKey: "cairo",
    fontWeight: FONT_FAMILIES.cairo.weights.bold,
    lineHeight: 1.25,
    letterSpacing: "0em",
    description: "Infographic units, badges, and metric labels.",
  },
} as const satisfies Record<string, TypographyRoleToken>;

export type TypographyRoleKey = keyof typeof TYPOGRAPHY_ROLES;

/**
 * Contract for future local font loading.
 * Kept intentionally separate from typography tokens until verified font files
 * are placed in `public/fonts/`.
 */
export type FontFileFormat = "woff2" | "woff" | "truetype" | "opentype";

export interface LocalFontFaceDescriptor {
  readonly family: string;
  readonly weight: FontWeightValue;
  readonly style: "normal" | "italic";
  /** Relative path inside `public/`, e.g. `"fonts/Alexandria-ExtraBold.woff2"` */
  readonly publicPath: string;
  readonly format?: FontFileFormat;
}

export const FONT_LOADING_CONFIG = {
  status: "unloaded" as const,
  assetsDirectory: "public/fonts" as const,
  supportedFormats: ["woff2", "woff", "truetype", "opentype"] as const,
  registeredFaces: [] as readonly LocalFontFaceDescriptor[],
} as const;
