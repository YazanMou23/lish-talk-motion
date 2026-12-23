import React from "react";
import { Composition } from "remotion";
import { getLayoutProfile, useBrandFonts } from "../brand";
import {
  RESIDENCE_AND_CITIZENSHIP_STORYBOARD,
  RESIDENCE_AND_CITIZENSHIP_TOTAL_FRAMES,
} from "../data";
import { StoryboardRenderer, type StoryboardConfig } from "../scenes";

export const RESIDENCE_AND_CITIZENSHIP_COMPOSITION_ID =
  "ResidenceAndCitizenshipTest";

export interface ResidenceAndCitizenshipTestProps {
  readonly storyboard?: StoryboardConfig;
  readonly logoPublicPath?: string;
}

/**
 * Demonstration video assembling all eight LISH.TALK scene types from the
 * data-driven "الإقامة والجنسية في ألمانيا" storyboard.
 *
 * Total duration: 1,080 frames (36.0 seconds at 30 FPS) in 1080x1920 vertical format.
 */
export const ResidenceAndCitizenshipTestVideo: React.FC<
  ResidenceAndCitizenshipTestProps
> = ({
  storyboard = RESIDENCE_AND_CITIZENSHIP_STORYBOARD,
  logoPublicPath,
}) => {
  useBrandFonts();

  return (
    <StoryboardRenderer
      storyboard={storyboard}
      logoPublicPath={logoPublicPath}
    />
  );
};

export const ResidenceAndCitizenshipTestComposition: React.FC = () => {
  const layout = getLayoutProfile(
    RESIDENCE_AND_CITIZENSHIP_STORYBOARD.layoutProfile,
  );

  return (
    <Composition
      id={RESIDENCE_AND_CITIZENSHIP_COMPOSITION_ID}
      component={ResidenceAndCitizenshipTestVideo}
      durationInFrames={RESIDENCE_AND_CITIZENSHIP_TOTAL_FRAMES}
      fps={RESIDENCE_AND_CITIZENSHIP_STORYBOARD.fps}
      width={layout.width}
      height={layout.height}
    />
  );
};
