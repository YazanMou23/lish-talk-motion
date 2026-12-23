/**
 * LISH.TALK Local Font Loading Architecture
 *
 * Keeps font loading decoupled from typography components and brand tokens.
 *
 * IMPORTANT:
 * - No local font files are currently present in `public/fonts/`.
 * - `REGISTERED_LOCAL_FONTS` MUST remain empty until verified font files are
 *   added to `public/fonts/`.
 * - Never pass a nonexistent path to `staticFile()` or `FontFace`.
 * - Until real local fonts are registered, the system deterministically stays
 *   in `"unloaded"` status and renders cleanly with CSS fallback stacks.
 */

import { useEffect, useState } from "react";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";
import {
  FONT_FAMILIES,
  FONT_LOADING_CONFIG,
  type FontFamilyKey,
  type FontFileFormat,
  type FontWeightValue,
  type LocalFontFaceDescriptor,
} from "./typography";

export interface ExpectedFontFileSpec {
  readonly familyKey: FontFamilyKey;
  readonly family: string;
  readonly weight: FontWeightValue;
  readonly style: "normal";
  /** Recommended filename inside `public/fonts/` once real font files are added */
  readonly expectedFilename: string;
  readonly roleSummary: string;
}

/**
 * Expected local font manifest (documentation & future registration blueprint only).
 * These entries are NEVER fetched or passed to `staticFile()` automatically.
 */
export const EXPECTED_LOCAL_FONT_MANIFEST: readonly ExpectedFontFileSpec[] = [
  {
    familyKey: "alexandria",
    family: FONT_FAMILIES.alexandria.name,
    weight: FONT_FAMILIES.alexandria.weights.extrabold,
    style: "normal",
    expectedFilename: "Alexandria-ExtraBold.woff2",
    roleSummary: "Primary hooks and major headlines",
  },
  {
    familyKey: "alexandria",
    family: FONT_FAMILIES.alexandria.name,
    weight: FONT_FAMILIES.alexandria.weights.bold,
    style: "normal",
    expectedFilename: "Alexandria-Bold.woff2",
    roleSummary: "Secondary headlines",
  },
  {
    familyKey: "alexandria",
    family: FONT_FAMILIES.alexandria.name,
    weight: FONT_FAMILIES.alexandria.weights.medium,
    style: "normal",
    expectedFilename: "Alexandria-Medium.woff2",
    roleSummary: "Supporting text (when available)",
  },
  {
    familyKey: "alexandria",
    family: FONT_FAMILIES.alexandria.name,
    weight: FONT_FAMILIES.alexandria.weights.regular,
    style: "normal",
    expectedFilename: "Alexandria-Regular.woff2",
    roleSummary: "Light supporting text (when available)",
  },
  {
    familyKey: "ibmPlexSansArabic",
    family: FONT_FAMILIES.ibmPlexSansArabic.name,
    weight: FONT_FAMILIES.ibmPlexSansArabic.weights.semibold,
    style: "normal",
    expectedFilename: "IBMPlexSansArabic-SemiBold.woff2",
    roleSummary: "Emphasized explanatory text",
  },
  {
    familyKey: "ibmPlexSansArabic",
    family: FONT_FAMILIES.ibmPlexSansArabic.name,
    weight: FONT_FAMILIES.ibmPlexSansArabic.weights.medium,
    style: "normal",
    expectedFilename: "IBMPlexSansArabic-Medium.woff2",
    roleSummary: "Primary explanatory copy and information",
  },
  {
    familyKey: "ibmPlexSansArabic",
    family: FONT_FAMILIES.ibmPlexSansArabic.name,
    weight: FONT_FAMILIES.ibmPlexSansArabic.weights.regular,
    style: "normal",
    expectedFilename: "IBMPlexSansArabic-Regular.woff2",
    roleSummary: "Long-form copy and source citations",
  },
  {
    familyKey: "cairo",
    family: FONT_FAMILIES.cairo.name,
    weight: FONT_FAMILIES.cairo.weights.black,
    style: "normal",
    expectedFilename: "Cairo-Black.woff2",
    roleSummary: "Hero statistics and primary numbers",
  },
  {
    familyKey: "cairo",
    family: FONT_FAMILIES.cairo.name,
    weight: FONT_FAMILIES.cairo.weights.extrabold,
    style: "normal",
    expectedFilename: "Cairo-ExtraBold.woff2",
    roleSummary: "Infographic numbers and figures",
  },
  {
    familyKey: "cairo",
    family: FONT_FAMILIES.cairo.name,
    weight: FONT_FAMILIES.cairo.weights.bold,
    style: "normal",
    expectedFilename: "Cairo-Bold.woff2",
    roleSummary: "Metric labels and emphasis",
  },
] as const;

/**
 * Active local font registry.
 * Remains strictly empty until verified files exist in `public/fonts/`.
 * Only add descriptors here after confirming the matching files exist on disk.
 */
export const REGISTERED_LOCAL_FONTS: readonly LocalFontFaceDescriptor[] =
  FONT_LOADING_CONFIG.registeredFaces;

export type FontLoadState = "unloaded" | "loading" | "loaded" | "error";

export interface FontLoadingSnapshot {
  readonly status: FontLoadState;
  readonly usingFallback: boolean;
  readonly registeredCount: number;
  readonly loadedFamilies: readonly string[];
  readonly unloadedFamilies: readonly string[];
}

const ALL_BRAND_FAMILY_NAMES: readonly string[] = [
  FONT_FAMILIES.alexandria.name,
  FONT_FAMILIES.ibmPlexSansArabic.name,
  FONT_FAMILIES.cairo.name,
];

const inferFontFormat = (
  publicPath: string,
  explicitFormat?: FontFileFormat,
): FontFileFormat => {
  if (explicitFormat) {
    return explicitFormat;
  }
  const lower = publicPath.toLowerCase();
  if (lower.endsWith(".woff2")) return "woff2";
  if (lower.endsWith(".woff")) return "woff";
  if (lower.endsWith(".otf")) return "opentype";
  return "truetype";
};

let currentSnapshot: FontLoadingSnapshot = {
  status: "unloaded",
  usingFallback: true,
  registeredCount: REGISTERED_LOCAL_FONTS.length,
  loadedFamilies: [],
  unloadedFamilies: [...ALL_BRAND_FAMILY_NAMES],
};

let cachedLoadPromise: Promise<FontLoadingSnapshot> | null = null;

export const getFontLoadingSnapshot = (): FontLoadingSnapshot => {
  return currentSnapshot;
};

/**
 * Deterministically loads all fonts listed in `REGISTERED_LOCAL_FONTS` using the
 * browser FontFace API and Remotion's `staticFile()`.
 *
 * When no fonts are registered (current state), resolves immediately in
 * `"unloaded"` fallback mode without making any network or file requests.
 */
export const loadRegisteredBrandFonts = async (
  faces: readonly LocalFontFaceDescriptor[] = REGISTERED_LOCAL_FONTS,
): Promise<FontLoadingSnapshot> => {
  if (faces.length === 0) {
    currentSnapshot = {
      status: "unloaded",
      usingFallback: true,
      registeredCount: 0,
      loadedFamilies: [],
      unloadedFamilies: [...ALL_BRAND_FAMILY_NAMES],
    };
    return currentSnapshot;
  }

  if (faces === REGISTERED_LOCAL_FONTS && cachedLoadPromise) {
    return cachedLoadPromise;
  }

  const runLoad = async (): Promise<FontLoadingSnapshot> => {
    if (
      typeof document === "undefined" ||
      typeof FontFace === "undefined" ||
      !("fonts" in document)
    ) {
      return currentSnapshot;
    }

    currentSnapshot = {
      ...currentSnapshot,
      status: "loading",
      registeredCount: faces.length,
    };

    const loadedFamilySet = new Set<string>();

    await Promise.all(
      faces.map(async (descriptor) => {
        const format = inferFontFormat(
          descriptor.publicPath,
          descriptor.format,
        );
        const url = staticFile(descriptor.publicPath);
        const face = new FontFace(
          descriptor.family,
          `url("${url}") format("${format}")`,
          {
            weight: String(descriptor.weight),
            style: descriptor.style,
            display: "block",
          },
        );
        const loaded = await face.load();
        document.fonts.add(loaded);
        loadedFamilySet.add(descriptor.family);
      }),
    );

    await document.fonts.ready;

    const loadedFamilies = ALL_BRAND_FAMILY_NAMES.filter((name) =>
      loadedFamilySet.has(name),
    );
    const unloadedFamilies = ALL_BRAND_FAMILY_NAMES.filter(
      (name) => !loadedFamilySet.has(name),
    );

    currentSnapshot = {
      status: loadedFamilies.length > 0 ? "loaded" : "unloaded",
      usingFallback: unloadedFamilies.length > 0,
      registeredCount: faces.length,
      loadedFamilies,
      unloadedFamilies,
    };

    return currentSnapshot;
  };

  const promise = runLoad();
  if (faces === REGISTERED_LOCAL_FONTS) {
    cachedLoadPromise = promise;
  }
  return promise;
};

/**
 * Remotion-safe hook that blocks rendering via `delayRender()` / `continueRender()`
 * ONLY when real local fonts are registered in `REGISTERED_LOCAL_FONTS`.
 *
 * When no fonts are registered yet, it performs no blocking and immediately
 * returns the `"unloaded"` fallback snapshot.
 */
export const useBrandFonts = (
  faces: readonly LocalFontFaceDescriptor[] = REGISTERED_LOCAL_FONTS,
): FontLoadingSnapshot => {
  const [snapshot, setSnapshot] = useState<FontLoadingSnapshot>(
    getFontLoadingSnapshot,
  );

  useEffect(() => {
    if (faces.length === 0) {
      return;
    }

    let cancelled = false;
    const handle = delayRender("Loading LISH.TALK local brand fonts");

    loadRegisteredBrandFonts(faces)
      .then((nextSnapshot) => {
        if (!cancelled) {
          setSnapshot(nextSnapshot);
        }
        continueRender(handle);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setSnapshot({
            ...getFontLoadingSnapshot(),
            status: "error",
            usingFallback: true,
          });
        }
        cancelRender(
          error instanceof Error
            ? error
            : new Error("Failed to load registered local brand fonts"),
        );
      });

    return () => {
      cancelled = true;
    };
  }, [faces]);

  return snapshot;
};
