import React from "react";
import {
  BORDER_WIDTHS,
  BRAND_COLORS,
  DEFAULT_TEXT_DIRECTION,
  RADII,
  SEMANTIC_COLORS,
  SPACING,
  Z_INDEX,
} from "../../brand";
import {
  PaperCutout,
  PaperLayer,
  TornPaperEdge,
} from "../../components/backgrounds";
import { Divider } from "../../components/shapes";
import {
  BodyText,
  HookText,
  SourceText,
  SupportingText,
} from "../../components/typography";
import { CutoutAssetSlot } from "../shared/CutoutAssetSlot";
import { SceneFrame } from "../shared/SceneFrame";
import type { WarningSceneConfig } from "../types";

export interface WarningSceneProps {
  readonly config: WarningSceneConfig;
  readonly logoPublicPath?: string;
}

const AlertEmblem: React.FC<{ readonly inverse?: boolean }> = ({
  inverse = false,
}) => (
  <svg
    width={48}
    height={48}
    viewBox="0 0 48 48"
    preserveAspectRatio="xMidYMid meet"
    aria-hidden="true"
    style={{ display: "block", flexShrink: 0 }}
  >
    <polygon
      points="24,4 45,42 3,42"
      fill={inverse ? BRAND_COLORS.paperLighter : BRAND_COLORS.accentRed}
    />
    <rect
      x={22}
      y={17}
      width={4}
      height={13}
      rx={2}
      fill={inverse ? BRAND_COLORS.accentRed : BRAND_COLORS.paperLighter}
    />
    <circle
      cx={24}
      cy={35}
      r={2.5}
      fill={inverse ? BRAND_COLORS.accentRed : BRAND_COLORS.paperLighter}
    />
  </svg>
);

/**
 * Editorial warning / important-note scene anchored by a bold torn-paper
 * crimson accent band and clear typographic hierarchy.
 */
export const WarningScene: React.FC<WarningSceneProps> = ({
  config,
  logoPublicPath,
}) => {
  const direction = config.direction ?? DEFAULT_TEXT_DIRECTION;
  const layout = config.layout ?? "torn-banner";
  const isDarkAlert = layout === "dark-alert";

  const backdropSlot = (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: Z_INDEX.shapes,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          height: 152,
          backgroundColor: isDarkAlert
            ? BRAND_COLORS.accentRed
            : BRAND_COLORS.ink,
        }}
      />
      <TornPaperEdge
        edge="bottom"
        color={isDarkAlert ? "accent" : "inverse"}
        thickness={28}
        amplitude={14}
        segments={46}
        seed={307}
      />
    </div>
  );

  return (
    <SceneFrame
      sceneId={config.id}
      sceneType={config.type}
      background={
        isDarkAlert
          ? {
              color: "inverse",
              textureIntensity: 0.14,
              vignette: true,
              ...config.background,
            }
          : config.background
      }
      layoutProfile={config.layoutProfile}
      direction={direction}
      logoPublicPath={logoPublicPath}
      backdropSlot={backdropSlot}
      contentStyle={{
        justifyContent: "space-between",
        gap: SPACING[6],
        paddingTop: SPACING[4],
      }}
    >
      {/* Warning stamp badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          alignSelf: "flex-start",
          gap: SPACING[4],
          padding: `${SPACING[3]}px ${SPACING[5]}px`,
          borderRadius: RADII.sm,
          backgroundColor: isDarkAlert
            ? BRAND_COLORS.accentRed
            : SEMANTIC_COLORS.background.surfaceElevated,
          border: `${BORDER_WIDTHS.regular}px solid ${
            isDarkAlert ? BRAND_COLORS.paperLighter : BRAND_COLORS.accentRed
          }`,
        }}
      >
        <AlertEmblem inverse={isDarkAlert} />
        <SupportingText
          direction={direction}
          color={isDarkAlert ? "onAccent" : "accent"}
          fontSize={30}
          maxWidth="100%"
        >
          {config.warningLabel ?? config.eyebrow ?? "تنبيه مهم"}
        </SupportingText>
      </div>

      {/* Main torn-paper warning centerpiece */}
      <PaperCutout
        edges={["top", "bottom"]}
        color={isDarkAlert ? "accent" : "accent"}
        padding={8}
        tearDepth={14}
        segments={38}
        seed={331}
        shadow="crisp"
        textureIntensity={0.14}
        direction={direction}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: SPACING[4],
            padding: `${SPACING[2]}px 0`,
          }}
        >
          <HookText
            direction={direction}
            color="onAccent"
            fontSize={58}
            lineHeight={1.26}
            emphasis={config.emphasis}
            animation={config.animation}
            maxWidth="100%"
          >
            {config.headline}
          </HookText>
        </div>
      </PaperCutout>

      {/* Supporting calm explanation / optional cutout */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: SPACING[5],
        }}
      >
        {layout === "cutout-callout" && config.asset ? (
          <div style={{ display: "flex", justifyContent: "center" }}>
            <CutoutAssetSlot
              asset={config.asset}
              width="82%"
              height={320}
              rotation={config.asset.rotation ?? -1.5}
              direction={direction}
            />
          </div>
        ) : null}

        {config.supportingText ? (
          <PaperLayer
            color={isDarkAlert ? "surface" : "surfaceElevated"}
            backingColor={isDarkAlert ? "accent" : "ink"}
            backingOffsetX={SPACING[2]}
            backingOffsetY={SPACING[2]}
            padding={6}
            borderColor="strong"
            direction={direction}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: SPACING[3],
              }}
            >
              <BodyText
                direction={direction}
                color="primary"
                fontSize={30}
                lineHeight={1.6}
                maxWidth="100%"
              >
                {config.supportingText}
              </BodyText>

              {config.detailNote ? (
                <>
                  <Divider color="subtle" thickness="hairline" />
                  <SourceText
                    direction={direction}
                    color="muted"
                    fontSize={23}
                    maxWidth="100%"
                  >
                    {config.detailNote}
                  </SourceText>
                </>
              ) : null}
            </div>
          </PaperLayer>
        ) : null}
      </div>
    </SceneFrame>
  );
};
