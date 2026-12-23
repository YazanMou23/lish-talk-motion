import React from "react";
import {
  BORDER_WIDTHS,
  BRAND_COLORS,
  DEFAULT_TEXT_DIRECTION,
  SEMANTIC_COLORS,
  SPACING,
} from "../../brand";
import {
  PaperCutout,
  PaperSurface,
  TornPaperEdge,
} from "../../components/backgrounds";
import { Divider } from "../../components/shapes";
import {
  BodyText,
  Headline,
  SourceText,
  SupportingText,
} from "../../components/typography";
import { CutoutAssetSlot } from "../shared/CutoutAssetSlot";
import { SceneFrame } from "../shared/SceneFrame";
import type { ExplanationSceneConfig } from "../types";

export interface ExplanationSceneProps {
  readonly config: ExplanationSceneConfig;
  readonly logoPublicPath?: string;
}

/**
 * Editorial concept-breakdown scene pairing open typography and structured
 * notes with single or dual photographic cutout collage elements.
 */
export const ExplanationScene: React.FC<ExplanationSceneProps> = ({
  config,
  logoPublicPath,
}) => {
  const direction = config.direction ?? DEFAULT_TEXT_DIRECTION;
  const layout =
    config.layout ??
    (config.secondaryAsset ? "dual-cutout-collage" : "cutout-below");

  return (
    <SceneFrame
      sceneId={config.id}
      sceneType={config.type}
      background={config.background}
      layoutProfile={config.layoutProfile}
      direction={direction}
      logoPublicPath={logoPublicPath}
      contentStyle={{
        justifyContent: "space-between",
        gap: SPACING[6],
      }}
    >
      {/* Top editorial text block — open on warm paper canvas */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: SPACING[4],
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

        <Headline
          direction={direction}
          fontSize={52}
          lineHeight={1.26}
          emphasis={config.emphasis}
          animation={config.animation}
          maxWidth="100%"
        >
          {config.headline}
        </Headline>

        {config.supportingText ? (
          <BodyText
            direction={direction}
            color="secondary"
            fontSize={32}
            lineHeight={1.6}
            maxWidth="100%"
          >
            {config.supportingText}
          </BodyText>
        ) : null}
      </div>

      {/* Middle/Lower visual composition driven by layout variant */}
      {layout === "dual-cutout-collage" &&
      config.asset &&
      config.secondaryAsset ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: SPACING[5],
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: SPACING[5],
            }}
          >
            <CutoutAssetSlot
              asset={config.asset}
              width="48%"
              height={400}
              rotation={config.asset.rotation ?? 2.2}
              direction={direction}
            />
            <CutoutAssetSlot
              asset={config.secondaryAsset}
              width="48%"
              height={400}
              rotation={config.secondaryAsset.rotation ?? -2.2}
              direction={direction}
              style={{ marginTop: SPACING[6] }}
            />
          </div>

          {config.keyPoints && config.keyPoints.length > 0 ? (
            <PaperCutout
              edges={["top"]}
              color="surfaceElevated"
              padding={5}
              tearDepth={10}
              seed={145}
              shadow="subtle"
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: SPACING[3],
                }}
              >
                {config.keyPoints.map((point, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "baseline",
                      gap: SPACING[3],
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: 10,
                        height: 10,
                        backgroundColor: BRAND_COLORS.accentRed,
                        flexShrink: 0,
                      }}
                    />
                    <BodyText
                      direction={direction}
                      fontSize={28}
                      lineHeight={1.5}
                      maxWidth="100%"
                    >
                      {point}
                    </BodyText>
                  </div>
                ))}
              </div>
            </PaperCutout>
          ) : null}
        </div>
      ) : layout === "cutout-below" && config.asset ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: SPACING[5],
          }}
        >
          {/* Paper backing strip + photographic cutout */}
          <div style={{ position: "relative", paddingTop: SPACING[2] }}>
            <PaperSurface
              color="surface"
              padding={5}
              radius="none"
              borderWidth="none"
              textureIntensity={0.18}
              style={{
                borderTop: `${BORDER_WIDTHS.regular}px solid ${SEMANTIC_COLORS.border.medium}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  padding: `${SPACING[3]}px 0`,
                }}
              >
                <CutoutAssetSlot
                  asset={config.asset}
                  width="88%"
                  height={370}
                  rotation={config.asset.rotation ?? -1.6}
                  direction={direction}
                />
              </div>
            </PaperSurface>
            <TornPaperEdge
              edge="bottom"
              color="surface"
              thickness={24}
              amplitude={12}
              segments={42}
              seed={112}
              strokeColor="subtle"
            />
          </div>

          {config.keyPoints && config.keyPoints.length > 0 ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: SPACING[3],
              }}
            >
              {config.keyPoints.map((point, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "baseline",
                    gap: SPACING[3],
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: 10,
                      height: 10,
                      backgroundColor: BRAND_COLORS.ink,
                      flexShrink: 0,
                    }}
                  />
                  <BodyText
                    direction={direction}
                    fontSize={28}
                    lineHeight={1.5}
                    maxWidth="100%"
                  >
                    {point}
                  </BodyText>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        /* Pure editorial notes layout without forcing an image slot */
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: SPACING[5],
          }}
        >
          <Divider variant="accent" color="medium" />
          <PaperCutout
            edges={["top", "bottom"]}
            color="surfaceElevated"
            padding={7}
            tearDepth={12}
            seed={171}
            shadow="crisp"
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: SPACING[4],
              }}
            >
              {(config.keyPoints ?? []).map((point, index) => (
                <BodyText
                  key={index}
                  direction={direction}
                  variant="emphasis"
                  fontSize={30}
                  lineHeight={1.55}
                  maxWidth="100%"
                >
                  {`— ${point}`}
                </BodyText>
              ))}
            </div>
          </PaperCutout>
        </div>
      )}

      {/* Optional footnote source */}
      {config.source ? (
        <SourceText
          direction={direction}
          prefix="المصدر:"
          fontSize={22}
          maxWidth="100%"
        >
          {config.source.url
            ? `${config.source.name} (${config.source.url})`
            : config.source.name}
        </SourceText>
      ) : null}
    </SceneFrame>
  );
};
