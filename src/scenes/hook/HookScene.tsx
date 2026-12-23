import React from "react";
import {
  BRAND_COLORS,
  DEFAULT_TEXT_DIRECTION,
  SPACING,
  Z_INDEX,
} from "../../brand";
import { PaperCutout, TornPaperEdge } from "../../components/backgrounds";
import { Divider } from "../../components/shapes";
import {
  BodyText,
  HookText,
  SupportingText,
} from "../../components/typography";
import { CutoutAssetSlot } from "../shared/CutoutAssetSlot";
import { SceneFrame } from "../shared/SceneFrame";
import type { HookSceneConfig } from "../types";

export interface HookSceneProps {
  readonly config: HookSceneConfig;
  readonly logoPublicPath?: string;
}

/**
 * Attention-grabbing editorial opening scene.
 *
 * Designed as an open paper collage — bold headline typography anchored in
 * generous negative space over an angled photographic cutout stage.
 */
export const HookScene: React.FC<HookSceneProps> = ({
  config,
  logoPublicPath,
}) => {
  const direction = config.direction ?? DEFAULT_TEXT_DIRECTION;
  const layout = config.layout ?? "dual-cutout";

  const backdropSlot = (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: Z_INDEX.shapes,
        pointerEvents: "none",
      }}
    >
      <TornPaperEdge
        edge="top"
        color="surface"
        thickness={28}
        amplitude={15}
        segments={46}
        seed={21}
        strokeColor="subtle"
      />
      <div
        style={{
          height: 280,
          backgroundColor: BRAND_COLORS.paperLight,
        }}
      />
    </div>
  );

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
        paddingBottom: SPACING[6],
      }}
    >
      {/* Editorial open-paper headline block */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: SPACING[5],
        }}
      >
        {config.eyebrow ? (
          <SupportingText
            direction={direction}
            color="accent"
            fontSize={28}
            maxWidth="100%"
          >
            {config.eyebrow}
          </SupportingText>
        ) : null}

        <HookText
          direction={direction}
          fontSize={68}
          lineHeight={1.2}
          emphasis={config.emphasis}
          animation={config.animation}
          maxWidth="100%"
        >
          {config.headline}
        </HookText>

        <Divider variant="accent" color="medium" thickness="regular" />

        {config.supportingText ? (
          <BodyText
            direction={direction}
            color="secondary"
            fontSize={32}
            lineHeight={1.55}
            maxWidth="100%"
          >
            {config.supportingText}
          </BodyText>
        ) : null}
      </div>

      {/* Collage visual stage */}
      {layout === "dual-cutout" && config.asset && config.secondaryAsset ? (
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 520,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: SPACING[4],
          }}
        >
          <CutoutAssetSlot
            asset={config.asset}
            width="48%"
            height={440}
            rotation={config.asset.rotation ?? 2.4}
            direction={direction}
            style={{ marginTop: -SPACING[6] }}
          />
          <CutoutAssetSlot
            asset={config.secondaryAsset}
            width="48%"
            height={440}
            rotation={config.secondaryAsset.rotation ?? -2.8}
            direction={direction}
            style={{ marginTop: SPACING[8] }}
          />
        </div>
      ) : layout === "hero-cutout" && config.asset ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            paddingTop: SPACING[4],
          }}
        >
          <CutoutAssetSlot
            asset={config.asset}
            width="86%"
            height={480}
            rotation={config.asset.rotation ?? -1.5}
            direction={direction}
          />
        </div>
      ) : (
        <PaperCutout
          edges={["top", "bottom"]}
          color="surfaceElevated"
          padding={8}
          tearDepth={12}
          seed={33}
          shadow="crisp"
        >
          <SupportingText
            direction={direction}
            align="center"
            color="primary"
            fontSize={30}
            maxWidth="100%"
          >
            {config.supportingText ?? config.headline}
          </SupportingText>
        </PaperCutout>
      )}
    </SceneFrame>
  );
};
