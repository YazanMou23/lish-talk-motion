import React from "react";
import {
  BRAND_ALPHA_COLORS,
  BRAND_COLORS,
  DEFAULT_TEXT_DIRECTION,
  FONT_STACKS,
  SPACING,
  Z_INDEX,
} from "../../brand";
import {
  PaperCutout,
  PaperLayer,
  TornPaperEdge,
} from "../../components/backgrounds";
import {
  BodyText,
  HookText,
  SupportingText,
} from "../../components/typography";
import { CutoutAssetSlot } from "../shared/CutoutAssetSlot";
import { SceneFrame } from "../shared/SceneFrame";
import type { QuestionSceneConfig } from "../types";

export interface QuestionSceneProps {
  readonly config: QuestionSceneConfig;
  readonly logoPublicPath?: string;
}

/**
 * Editorial inquiry scene built around visual contrast between two distinct
 * paper planes and generous negative space around the central question.
 */
export const QuestionScene: React.FC<QuestionSceneProps> = ({
  config,
  logoPublicPath,
}) => {
  const direction = config.direction ?? DEFAULT_TEXT_DIRECTION;
  const layout = config.layout ?? "split-layers";

  const backdropSlot =
    layout === "split-layers" ? (
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: Z_INDEX.shapes,
        }}
      >
        {/* Upper contrasting warm-light paper plane with torn lower seam */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 760,
            backgroundColor: BRAND_COLORS.paperLighter,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 758,
            left: 0,
            right: 0,
          }}
        >
          <TornPaperEdge
            edge="bottom"
            color="surfaceElevated"
            thickness={32}
            amplitude={16}
            segments={48}
            seed={64}
            strokeColor="medium"
          />
        </div>

        {/* Subtle oversized editorial question mark watermark in negative space */}
        <div
          style={{
            position: "absolute",
            top: 560,
            left: 64,
            fontFamily: FONT_STACKS.display,
            fontWeight: 800,
            fontSize: 420,
            lineHeight: 1,
            color: BRAND_ALPHA_COLORS.inkScrim,
            userSelect: "none",
          }}
        >
          {direction === "rtl" ? "؟" : "?"}
        </div>
      </div>
    ) : null;

  return (
    <SceneFrame
      sceneId={config.id}
      sceneType={config.type}
      background={config.background}
      layoutProfile={config.layoutProfile}
      direction={direction}
      logoPublicPath={logoPublicPath}
      backdropSlot={backdropSlot}
      contentStyle={{
        justifyContent: "space-between",
        gap: SPACING[8],
      }}
    >
      {/* Upper paper plane — context / premise */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: SPACING[4],
          paddingTop: SPACING[6],
        }}
      >
        {config.eyebrow ? (
          <SupportingText
            direction={direction}
            color="accent"
            fontSize={26}
            maxWidth="100%"
          >
            {config.eyebrow}
          </SupportingText>
        ) : null}

        {config.premise ? (
          <BodyText
            direction={direction}
            color="secondary"
            fontSize={34}
            lineHeight={1.55}
            maxWidth="100%"
          >
            {config.premise}
          </BodyText>
        ) : null}
      </div>

      {/* Central focal question — straddling the editorial contrast */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: SPACING[5],
        }}
      >
        <HookText
          direction={direction}
          align={layout === "centered-inquiry" ? "center" : "start"}
          fontSize={66}
          lineHeight={1.24}
          emphasis={config.emphasis}
          animation={config.animation}
          maxWidth="100%"
        >
          {config.headline}
        </HookText>

        {config.supportingText ? (
          <BodyText
            direction={direction}
            align={layout === "centered-inquiry" ? "center" : "start"}
            color="secondary"
            fontSize={32}
            lineHeight={1.6}
            maxWidth="100%"
          >
            {config.supportingText}
          </BodyText>
        ) : null}
      </div>

      {/* Lower contrasting paper plane — visual counterpoint or cutout */}
      {layout === "cutout-prompt" && config.asset ? (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <CutoutAssetSlot
            asset={config.asset}
            width="82%"
            height={360}
            rotation={config.asset.rotation ?? 1.6}
            direction={direction}
          />
        </div>
      ) : config.contrastLabel ? (
        <PaperLayer
          color="inverse"
          backingColor="accent"
          backingOffsetX={SPACING[3]}
          backingOffsetY={SPACING[3]}
          rotation={-0.8}
          padding={6}
          borderColor="strong"
          textureIntensity={0.08}
          direction={direction}
        >
          <SupportingText
            direction={direction}
            color="onDark"
            fontSize={30}
            maxWidth="100%"
          >
            {config.contrastLabel}
          </SupportingText>
        </PaperLayer>
      ) : (
        <PaperCutout
          edges={["top"]}
          color="surface"
          padding={6}
          tearDepth={10}
          seed={88}
          shadow="subtle"
        >
          <SupportingText
            direction={direction}
            color="muted"
            fontSize={26}
            maxWidth="100%"
          >
            {config.eyebrow ?? "سؤال أساسي"}
          </SupportingText>
        </PaperCutout>
      )}
    </SceneFrame>
  );
};
