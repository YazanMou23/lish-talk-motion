import React from "react";
import {
  BORDER_WIDTHS,
  BRAND_ALPHA_COLORS,
  BRAND_COLORS,
  DEFAULT_TEXT_DIRECTION,
  RADII,
  SEMANTIC_COLORS,
  SPACING,
  type TextDirection,
} from "../../brand";
import { PaperLayer, PaperSurface } from "../../components/backgrounds";
import { ComparisonCard } from "../../components/cards";
import { Divider } from "../../components/shapes";
import {
  BodyText,
  Headline,
  Subheadline,
  SupportingText,
} from "../../components/typography";
import { resolveVisualColor } from "../../utils";
import { CutoutAssetSlot } from "../shared/CutoutAssetSlot";
import { SceneFrame } from "../shared/SceneFrame";
import type { ComparisonColumnItem, ComparisonSceneConfig } from "../types";

export interface ComparisonSceneProps {
  readonly config: ComparisonSceneConfig;
  readonly logoPublicPath?: string;
}

const DiptychSheet: React.FC<{
  readonly item: ComparisonColumnItem;
  readonly inverse?: boolean;
  readonly direction: TextDirection;
}> = ({ item, inverse = false, direction }) => {
  const accent = resolveVisualColor(
    item.accentColor ?? (inverse ? "logo" : "accent"),
  );

  return (
    <PaperSurface
      color={inverse ? "inverse" : "surfaceElevated"}
      padding={6}
      radius="md"
      borderWidth="regular"
      borderColor={inverse ? "strong" : "medium"}
      elevation="crisp"
      textureIntensity={inverse ? 0.08 : 0.18}
      direction={direction}
      style={{
        flex: 1,
        minWidth: 0,
        borderTop: `${BORDER_WIDTHS.accentBar}px solid ${accent}`,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: SPACING[4],
        }}
      >
        {/* Distinction badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            alignSelf: "flex-start",
            gap: SPACING[2],
            padding: `${SPACING[1]}px ${SPACING[3]}px`,
            borderRadius: RADII.pill,
            backgroundColor: inverse
              ? BRAND_COLORS.accentRed
              : SEMANTIC_COLORS.background.canvas,
            border: `${BORDER_WIDTHS.hairline}px solid ${
              inverse ? BRAND_COLORS.accentRed : SEMANTIC_COLORS.border.medium
            }`,
          }}
        >
          <SupportingText
            direction={direction}
            color={inverse ? "onAccent" : "primary"}
            fontSize={22}
            maxWidth="100%"
          >
            {item.badge}
          </SupportingText>
        </div>

        {/* Optional mini cutout per comparison side */}
        {item.asset ? (
          <CutoutAssetSlot
            asset={item.asset}
            width="100%"
            height={210}
            rotation={item.asset.rotation ?? (inverse ? -1.5 : 1.5)}
            direction={direction}
          />
        ) : null}

        <Subheadline
          direction={direction}
          color={inverse ? "onDark" : "primary"}
          fontSize={36}
          maxWidth="100%"
        >
          {item.title}
        </Subheadline>

        <BodyText
          direction={direction}
          color={inverse ? "onDark" : "secondary"}
          fontSize={26}
          lineHeight={1.55}
          maxWidth="100%"
        >
          {item.description}
        </BodyText>

        {item.points && item.points.length > 0 ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: SPACING[2],
              paddingTop: SPACING[2],
              borderTop: `${BORDER_WIDTHS.hairline}px solid ${
                inverse
                  ? BRAND_ALPHA_COLORS.paperTranslucent
                  : SEMANTIC_COLORS.border.subtle
              }`,
            }}
          >
            {item.points.map((point, index) => (
              <SupportingText
                key={index}
                direction={direction}
                color={inverse ? "onDark" : "primary"}
                fontSize={23}
                lineHeight={1.45}
                maxWidth="100%"
              >
                {`• ${point}`}
              </SupportingText>
            ))}
          </div>
        ) : null}
      </div>
    </PaperSurface>
  );
};

/**
 * Two-sided editorial comparison scene keeping two concepts visually distinct
 * through contrasting paper surfaces, accent bars, and optional cutouts.
 */
export const ComparisonScene: React.FC<ComparisonSceneProps> = ({
  config,
  logoPublicPath,
}) => {
  const direction = config.direction ?? DEFAULT_TEXT_DIRECTION;
  const layout = config.layout ?? "editorial-diptych";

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
      {/* Scene header */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: SPACING[3],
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
          lineHeight={1.24}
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
            fontSize={28}
            lineHeight={1.55}
            maxWidth="100%"
          >
            {config.supportingText}
          </BodyText>
        ) : null}
      </div>

      {/* Main comparison body */}
      {layout === "card" ? (
        <ComparisonCard
          direction={direction}
          padding={6}
          primary={{
            badge: config.primaryItem.badge,
            title: config.primaryItem.title,
            accentColor: config.primaryItem.accentColor ?? "accent",
            content: config.primaryItem.description,
          }}
          secondary={{
            badge: config.secondaryItem.badge,
            title: config.secondaryItem.title,
            accentColor: config.secondaryItem.accentColor ?? "ink",
            content: config.secondaryItem.description,
          }}
        />
      ) : layout === "stacked-sheets" ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: SPACING[6],
            flex: 1,
            justifyContent: "center",
          }}
        >
          <PaperLayer
            color="surfaceElevated"
            backingColor="accent"
            backingOffsetX={SPACING[2]}
            backingOffsetY={SPACING[2]}
            rotation={0.5}
            padding={6}
            direction={direction}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: SPACING[2] }}>
              <SupportingText direction={direction} color="accent" fontSize={22} maxWidth="100%">
                {config.primaryItem.badge}
              </SupportingText>
              <Subheadline direction={direction} fontSize={34} maxWidth="100%">
                {config.primaryItem.title}
              </Subheadline>
              <BodyText direction={direction} color="secondary" fontSize={26} maxWidth="100%">
                {config.primaryItem.description}
              </BodyText>
            </div>
          </PaperLayer>

          <PaperLayer
            color="inverse"
            backingColor="paperLight"
            backingOffsetX={-SPACING[2]}
            backingOffsetY={SPACING[2]}
            rotation={-0.6}
            padding={6}
            borderColor="strong"
            textureIntensity={0.08}
            direction={direction}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: SPACING[2] }}>
              <SupportingText direction={direction} color="logo" fontSize={22} maxWidth="100%">
                {config.secondaryItem.badge}
              </SupportingText>
              <Subheadline direction={direction} color="onDark" fontSize={34} maxWidth="100%">
                {config.secondaryItem.title}
              </Subheadline>
              <BodyText direction={direction} color="onDark" fontSize={26} maxWidth="100%">
                {config.secondaryItem.description}
              </BodyText>
            </div>
          </PaperLayer>
        </div>
      ) : (
        /* Default: Editorial diptych — light paper sheet vs dark ink sheet */
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            gap: SPACING[5],
            flex: 1,
          }}
        >
          <DiptychSheet item={config.primaryItem} direction={direction} />
          <Divider
            orientation="vertical"
            color="medium"
            thickness="regular"
            variant="dashed"
          />
          <DiptychSheet
            item={config.secondaryItem}
            inverse
            direction={direction}
          />
        </div>
      )}
    </SceneFrame>
  );
};
