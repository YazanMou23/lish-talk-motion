/**
 * LISH.TALK Scene Architecture — Core Type Definitions & Timeline Utilities
 *
 * Defines strongly typed, data-driven scene configurations for all eight
 * LISH.TALK scene categories, shared asset slots, background options,
 * future-ready transition metadata, and deterministic timeline calculation.
 */

import type { LayoutProfileId, TextDirection } from "../brand";
import type { PaperTextureVariant } from "../components/backgrounds";
import type {
  EntranceAnimationProps,
  HighlightVariant,
  NumeralSystem,
} from "../types";
import type { VisualColorToken, VisualSurfaceColor } from "../utils";

export type SceneType =
  | "hook"
  | "question"
  | "explanation"
  | "comparison"
  | "statistics"
  | "warning"
  | "source"
  | "outro";

export interface SceneBackgroundConfig {
  /** Surface fill token from `src/brand`; defaults to `"canvas"` (`#EFE6D2`) */
  readonly color?: VisualSurfaceColor;
  /** Procedural grain intensity (`0` to `1`) */
  readonly textureIntensity?: number;
  readonly textureVariant?: PaperTextureVariant;
  /** Deterministic SVG noise seed */
  readonly textureSeed?: number;
  readonly vignette?: boolean;
}

/**
 * Configurable photographic cutout asset slot.
 *
 * - When `publicPath` is supplied (relative to `public/`, e.g. `"images/passport-cutout.png"`),
 *   `CutoutAssetSlot` renders the real transparent PNG/WebP via Remotion `<Img>` with
 *   `objectFit: "contain"` (never distorting aspect ratio).
 * - When `publicPath` is omitted, `CutoutAssetSlot` renders an unmistakably neutral
 *   studio placeholder indicating which real asset belongs in that slot.
 */
export interface CutoutAssetSpec {
  /** Unique slot identifier for asset tracking and storyboard mapping */
  readonly id: string;
  /** Human-readable description of the intended real photographic cutout */
  readonly label: string;
  /** Optional Arabic caption or short editorial tag shown near the slot */
  readonly caption?: string;
  /** Relative path inside `public/` once the real transparent PNG/WebP exists */
  readonly publicPath?: string;
  /** Optional expected aspect ratio (width / height) for placeholder framing */
  readonly aspectRatio?: number;
  /** Optional subtle deterministic collage rotation in degrees */
  readonly rotation?: number;
  /** Optional slot framing style when showing a placeholder */
  readonly kind?: "document" | "object" | "archival-photo" | "metaphor";
}

export interface SceneEmphasisConfig {
  /** Exact word(s) or phrase(s) to highlight inside the headline or supporting copy */
  readonly phrases: readonly string[];
  readonly variant?: HighlightVariant;
}

export interface SceneSourceReference {
  /** Official organization or source name (kept configurable) */
  readonly name: string;
  /** Official website URL or domain (rendered LTR-isolated) */
  readonly url?: string;
  /** Optional note reminding editors/viewers to verify current official rules */
  readonly note?: string;
}

/**
 * Forward-compatible transition descriptor (static boundaries in Phase 5).
 */
export interface SceneTransitionMetadata {
  readonly type?: "cut" | "fade" | "slide";
  readonly durationInFrames?: number;
}

export interface SceneBaseConfig {
  readonly id: string;
  readonly type: SceneType;
  /** Scene duration in frames at composition FPS */
  readonly durationInFrames: number;
  /** Optional eyebrow / section tag above the main headline */
  readonly eyebrow?: string;
  /** Main Arabic-first headline for the scene */
  readonly headline: string;
  /** Optional supporting explanation or body copy */
  readonly supportingText?: string;
  /** Optional word/phrase emphasis inside headline or supporting text */
  readonly emphasis?: SceneEmphasisConfig;
  /** Optional primary background customization */
  readonly background?: SceneBackgroundConfig;
  /** Optional primary photographic cutout asset */
  readonly asset?: CutoutAssetSpec;
  /** Optional secondary photographic cutout asset (for dual-cutout collages) */
  readonly secondaryAsset?: CutoutAssetSpec;
  /** Optional inline source/attribution reference */
  readonly source?: SceneSourceReference;
  /** Text direction; defaults to Arabic-first RTL */
  readonly direction?: TextDirection;
  /** Target format profile; defaults to `"vertical"` (1080x1920) */
  readonly layoutProfile?: LayoutProfileId;
  /** Forward-compatible motion hook (inactive in Phase 5) */
  readonly animation?: EntranceAnimationProps;
  /** Forward-compatible transition metadata (inactive in Phase 5) */
  readonly transition?: SceneTransitionMetadata;
}

export type HookSceneLayout =
  | "dual-cutout"
  | "hero-cutout"
  | "typographic-impact";

export interface HookSceneConfig extends SceneBaseConfig {
  readonly type: "hook";
  readonly layout?: HookSceneLayout;
}

export type QuestionSceneLayout =
  | "split-layers"
  | "centered-inquiry"
  | "cutout-prompt";

export interface QuestionSceneConfig extends SceneBaseConfig {
  readonly type: "question";
  readonly layout?: QuestionSceneLayout;
  /** Optional short premise shown on the contrasting upper paper layer */
  readonly premise?: string;
  /** Optional secondary prompt tag on the contrasting lower layer */
  readonly contrastLabel?: string;
}

export type ExplanationSceneLayout =
  | "cutout-below"
  | "dual-cutout-collage"
  | "editorial-notes";

export interface ExplanationSceneConfig extends SceneBaseConfig {
  readonly type: "explanation";
  readonly layout?: ExplanationSceneLayout;
  /** Optional short structured points rendered as clean editorial lines */
  readonly keyPoints?: readonly string[];
}

export type ComparisonSceneLayout =
  | "editorial-diptych"
  | "stacked-sheets"
  | "card";

export interface ComparisonColumnItem {
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly points?: readonly string[];
  readonly accentColor?: VisualColorToken;
  readonly asset?: CutoutAssetSpec;
}

export interface ComparisonSceneConfig extends SceneBaseConfig {
  readonly type: "comparison";
  readonly layout?: ComparisonSceneLayout;
  /** First column (right in RTL, left in LTR) */
  readonly primaryItem: ComparisonColumnItem;
  /** Second column (left in RTL, right in LTR) */
  readonly secondaryItem: ComparisonColumnItem;
}

export type StatisticsSceneLayout =
  | "hero-figure"
  | "split-metrics"
  | "cutout-stat";

export interface SecondaryMetricItem {
  readonly value: string | number;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly label: string;
  readonly numeralSystem?: NumeralSystem;
}

export interface StatisticsSceneConfig extends SceneBaseConfig {
  readonly type: "statistics";
  readonly layout?: StatisticsSceneLayout;
  readonly statValue: string | number;
  readonly statPrefix?: string;
  readonly statSuffix?: string;
  readonly statLabel: string;
  readonly numeralSystem?: NumeralSystem;
  readonly secondaryMetrics?: readonly SecondaryMetricItem[];
}

export type WarningSceneLayout =
  | "torn-banner"
  | "dark-alert"
  | "cutout-callout";

export interface WarningSceneConfig extends SceneBaseConfig {
  readonly type: "warning";
  readonly layout?: WarningSceneLayout;
  /** Short editorial warning label (e.g. `"ملاحظة مهمة"`) */
  readonly warningLabel?: string;
  /** Optional clarifying detail below the main warning */
  readonly detailNote?: string;
}

export type SourceSceneLayout = "archival-sheet" | "source-list";

export interface SourceSceneConfig extends SceneBaseConfig {
  readonly type: "source";
  readonly layout?: SourceSceneLayout;
  /** Primary list of official configurable sources */
  readonly sources: readonly SceneSourceReference[];
  /** Optional editorial disclaimer (e.g. not legal advice) */
  readonly disclaimer?: string;
}

export type OutroSceneLayout = "collage-finale" | "minimal-signoff";

export interface OutroSceneConfig extends SceneBaseConfig {
  readonly type: "outro";
  readonly layout?: OutroSceneLayout;
  /** Closing call-to-action or summary line */
  readonly ctaText?: string;
  /** Brand wordmark display label; defaults to `"LISH.TALK"` */
  readonly brandName?: string;
  /** Optional real logo path inside `public/logo/` once available (never faked) */
  readonly logoPublicPath?: string;
}

/**
 * Discriminated union of all supported LISH.TALK scene configurations.
 */
export type SceneConfig =
  | HookSceneConfig
  | QuestionSceneConfig
  | ExplanationSceneConfig
  | ComparisonSceneConfig
  | StatisticsSceneConfig
  | WarningSceneConfig
  | SourceSceneConfig
  | OutroSceneConfig;

export interface StoryboardConfig {
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly fps: number;
  readonly layoutProfile: LayoutProfileId;
  readonly scenes: readonly SceneConfig[];
}

export interface ScheduledScene {
  readonly scene: SceneConfig;
  readonly index: number;
  readonly startFrame: number;
  readonly endFrame: number;
  readonly durationInFrames: number;
}

/**
 * Computes deterministic, non-overlapping frame boundaries for every scene in a storyboard.
 */
export const computeStoryboardTimeline = (
  scenes: readonly SceneConfig[],
): ScheduledScene[] => {
  let cursor = 0;

  return scenes.map((scene, index) => {
    const durationInFrames = Math.max(1, Math.round(scene.durationInFrames));
    const startFrame = cursor;
    const endFrame = startFrame + durationInFrames;
    cursor = endFrame;

    return {
      scene,
      index,
      startFrame,
      endFrame,
      durationInFrames,
    };
  });
};

/**
 * Computes exact total duration in frames for a storyboard.
 */
export const getTotalDurationInFrames = (
  scenes: readonly SceneConfig[],
): number => {
  return computeStoryboardTimeline(scenes).reduce(
    (sum, item) => sum + item.durationInFrames,
    0,
  );
};
