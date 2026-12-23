import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ComparisonScene } from "./comparison/ComparisonScene";
import { ExplanationScene } from "./explanation/ExplanationScene";
import { HookScene } from "./hook/HookScene";
import { OutroScene } from "./outro/OutroScene";
import { QuestionScene } from "./question/QuestionScene";
import { SourceScene } from "./source/SourceScene";
import { StatisticsScene } from "./statistics/StatisticsScene";
import {
  computeStoryboardTimeline,
  type SceneConfig,
  type StoryboardConfig,
} from "./types";
import { WarningScene } from "./warning/WarningScene";

export interface SceneRendererProps {
  readonly scene: SceneConfig;
  /** Optional real brand logo path inside `public/` passed through to scenes */
  readonly logoPublicPath?: string;
}

/**
 * Strongly typed dispatcher mapping a `SceneConfig` discriminated union
 * directly to its dedicated scene component.
 */
export const SceneRenderer: React.FC<SceneRendererProps> = ({
  scene,
  logoPublicPath,
}) => {
  switch (scene.type) {
    case "hook":
      return <HookScene config={scene} logoPublicPath={logoPublicPath} />;
    case "question":
      return <QuestionScene config={scene} logoPublicPath={logoPublicPath} />;
    case "explanation":
      return (
        <ExplanationScene config={scene} logoPublicPath={logoPublicPath} />
      );
    case "comparison":
      return <ComparisonScene config={scene} logoPublicPath={logoPublicPath} />;
    case "statistics":
      return <StatisticsScene config={scene} logoPublicPath={logoPublicPath} />;
    case "warning":
      return <WarningScene config={scene} logoPublicPath={logoPublicPath} />;
    case "source":
      return <SourceScene config={scene} logoPublicPath={logoPublicPath} />;
    case "outro":
      return <OutroScene config={scene} logoPublicPath={logoPublicPath} />;
    default: {
      const exhaustiveCheck: never = scene;
      return exhaustiveCheck;
    }
  }
};

export interface StoryboardRendererProps {
  readonly storyboard: StoryboardConfig;
  readonly logoPublicPath?: string;
}

/**
 * Deterministic scene sequencer rendering a full `StoryboardConfig` using
 * exact non-overlapping Remotion `<Sequence>` frame ranges.
 */
export const StoryboardRenderer: React.FC<StoryboardRendererProps> = ({
  storyboard,
  logoPublicPath,
}) => {
  const scheduledScenes = computeStoryboardTimeline(storyboard.scenes);

  return (
    <AbsoluteFill data-lt-storyboard={storyboard.id}>
      {scheduledScenes.map((entry) => {
        const sceneWithProfile: SceneConfig = {
          ...entry.scene,
          layoutProfile: entry.scene.layoutProfile ?? storyboard.layoutProfile,
        };

        return (
          <Sequence
            key={entry.scene.id}
            from={entry.startFrame}
            durationInFrames={entry.durationInFrames}
            name={`${entry.index + 1}. ${entry.scene.type} — ${entry.scene.id}`}
          >
            <SceneRenderer
              scene={sceneWithProfile}
              logoPublicPath={logoPublicPath}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
