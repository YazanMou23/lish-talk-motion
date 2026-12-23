import React from "react";
import { Img, staticFile } from "remotion";
import {
  BORDER_WIDTHS,
  BRAND_COLORS,
  DEFAULT_TEXT_DIRECTION,
  LOGO_SPEC,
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
  SupportingText,
} from "../../components/typography";
import { SceneFrame } from "../shared/SceneFrame";
import type { OutroSceneConfig } from "../types";

export interface OutroSceneProps {
  readonly config: OutroSceneConfig;
  readonly logoPublicPath?: string;
}

/**
 * Editorial paper-collage closing scene combining a memorable takeaway with
 * the LISH.TALK brand identity (typographic wordmark until real logo asset is supplied).
 */
export const OutroScene: React.FC<OutroSceneProps> = ({
  config,
  logoPublicPath,
}) => {
  const direction = config.direction ?? DEFAULT_TEXT_DIRECTION;
  const layout = config.layout ?? "collage-finale";
  const resolvedLogoPath = config.logoPublicPath ?? logoPublicPath;
  const brandName = config.brandName ?? "LISH.TALK";

  const backdropSlot =
    layout === "collage-finale" ? (
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: Z_INDEX.shapes,
        }}
      >
        {/* Top warm editorial torn edge */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 112,
            backgroundColor: BRAND_COLORS.paperLighter,
          }}
        />
        <div style={{ position: "absolute", top: 110, left: 0, right: 0 }}>
          <TornPaperEdge
            edge="bottom"
            color="surfaceElevated"
            thickness={24}
            amplitude={12}
            segments={44}
            seed={503}
            strokeColor="subtle"
          />
        </div>

        {/* Lower dark ink paper collage base */}
        <div style={{ position: "absolute", bottom: 390, left: 0, right: 0 }}>
          <TornPaperEdge
            edge="top"
            color="inverse"
            thickness={32}
            amplitude={15}
            segments={46}
            seed={521}
          />
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 392,
            backgroundColor: BRAND_COLORS.ink,
          }}
        />
      </div>
    ) : null;

  return (
    <SceneFrame
      sceneId={config.id}
      sceneType={config.type}
      background={config.background}
      layoutProfile={config.layoutProfile}
      direction={direction}
      logoPublicPath={resolvedLogoPath}
      backdropSlot={backdropSlot}
      contentStyle={{
        justifyContent: "space-between",
        gap: SPACING[8],
        paddingTop: SPACING[8],
      }}
    >
      {/* Closing takeaway collage centerpiece */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: SPACING[6],
        }}
      >
        {config.eyebrow ? (
          <SupportingText
            direction={direction}
            align="center"
            color="accent"
            fontSize={28}
            maxWidth="100%"
          >
            {config.eyebrow}
          </SupportingText>
        ) : null}

        <PaperLayer
          color="surfaceElevated"
          backingColor="accent"
          backingOffsetX={SPACING[3]}
          backingOffsetY={SPACING[3]}
          rotation={-0.8}
          padding={8}
          borderColor="strong"
          direction={direction}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: SPACING[5],
            }}
          >
            <HookText
              direction={direction}
              align="center"
              fontSize={58}
              lineHeight={1.26}
              emphasis={config.emphasis}
              animation={config.animation}
              maxWidth="100%"
            >
              {config.headline}
            </HookText>

            {config.supportingText ? (
              <BodyText
                direction={direction}
                align="center"
                color="secondary"
                fontSize={30}
                lineHeight={1.6}
                maxWidth="100%"
              >
                {config.supportingText}
              </BodyText>
            ) : null}
          </div>
        </PaperLayer>
      </div>

      {/* Closing CTA strip */}
      {config.ctaText ? (
        <PaperCutout
          edges={["top", "bottom"]}
          color="surface"
          padding={5}
          tearDepth={10}
          seed={547}
          shadow="crisp"
        >
          <SupportingText
            direction={direction}
            align="center"
            color="primary"
            fontSize={30}
            maxWidth="100%"
          >
            {config.ctaText}
          </SupportingText>
        </PaperCutout>
      ) : null}

      {/* Brand Identity Lockup (uses real logo file if supplied; otherwise crisp typographic wordmark) */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: SPACING[4],
          paddingTop: SPACING[4],
        }}
      >
        <Divider
          variant="solid"
          color="accent"
          length={140}
          thickness="thick"
        />

        {resolvedLogoPath ? (
          <Img
            src={staticFile(resolvedLogoPath)}
            alt={brandName}
            style={{
              maxWidth: LOGO_SPEC.placements.vertical.maxWidth * 1.4,
              maxHeight: LOGO_SPEC.placements.vertical.maxHeight * 1.4,
              width: "auto",
              height: "auto",
              objectFit: LOGO_SPEC.integrity.objectFit,
              display: "block",
            }}
          />
        ) : (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: SPACING[3],
              padding: `${SPACING[3]}px ${SPACING[8]}px`,
              borderRadius: RADII.sm,
              backgroundColor:
                layout === "collage-finale"
                  ? SEMANTIC_COLORS.background.surfaceElevated
                  : BRAND_COLORS.ink,
              border: `${BORDER_WIDTHS.regular}px solid ${BRAND_COLORS.logoOrange}`,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: SPACING[4],
                height: SPACING[4],
                borderRadius: RADII.pill,
                backgroundColor: BRAND_COLORS.logoOrange,
                flexShrink: 0,
              }}
            />
            <SupportingText
              direction="ltr"
              align="center"
              color={layout === "collage-finale" ? "primary" : "onDark"}
              fontSize={38}
              fontWeight={800}
              style={{ letterSpacing: "0.08em" }}
            >
              {brandName}
            </SupportingText>
          </div>
        )}
      </div>
    </SceneFrame>
  );
};
