/**
 * LISH.TALK Scene Architecture — Public API
 */

export {
  ComparisonScene,
  type ComparisonSceneProps,
} from "./comparison/ComparisonScene";
export {
  ExplanationScene,
  type ExplanationSceneProps,
} from "./explanation/ExplanationScene";
export { HookScene, type HookSceneProps } from "./hook/HookScene";
export { OutroScene, type OutroSceneProps } from "./outro/OutroScene";
export { QuestionScene, type QuestionSceneProps } from "./question/QuestionScene";
export {
  SceneRenderer,
  StoryboardRenderer,
  type SceneRendererProps,
  type StoryboardRendererProps,
} from "./SceneRenderer";
export {
  CutoutAssetSlot,
  type CutoutAssetSlotProps,
} from "./shared/CutoutAssetSlot";
export { SceneFrame, type SceneFrameProps } from "./shared/SceneFrame";
export { SourceScene, type SourceSceneProps } from "./source/SourceScene";
export {
  StatisticsScene,
  type StatisticsSceneProps,
} from "./statistics/StatisticsScene";
export { WarningScene, type WarningSceneProps } from "./warning/WarningScene";

export {
  computeStoryboardTimeline,
  getTotalDurationInFrames,
  type ComparisonColumnItem,
  type ComparisonSceneConfig,
  type ComparisonSceneLayout,
  type CutoutAssetSpec,
  type ExplanationSceneConfig,
  type ExplanationSceneLayout,
  type HookSceneConfig,
  type HookSceneLayout,
  type OutroSceneConfig,
  type OutroSceneLayout,
  type QuestionSceneConfig,
  type QuestionSceneLayout,
  type SceneBackgroundConfig,
  type SceneBaseConfig,
  type SceneConfig,
  type SceneEmphasisConfig,
  type SceneSourceReference,
  type SceneTransitionMetadata,
  type SceneType,
  type ScheduledScene,
  type SecondaryMetricItem,
  type SourceSceneConfig,
  type SourceSceneLayout,
  type StatisticsSceneConfig,
  type StatisticsSceneLayout,
  type StoryboardConfig,
  type WarningSceneConfig,
  type WarningSceneLayout,
} from "./types";
