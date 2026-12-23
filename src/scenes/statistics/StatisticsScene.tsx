import React from "react";
import {
  BRAND_COLORS,
  DEFAULT_TEXT_DIRECTION,
  SPACING,
  Z_INDEX,
} from "../../brand";
import { PaperCutout, TornPaperEdge } from "../../components/backgrounds";
import { StatisticCard } from "../../components/cards";
import { Divider } from "../../components/shapes";
import {
  BodyText,
  Headline,
  SourceText,
  StatLabel,
  StatNumber,
  SupportingText,
} from "../../components/typography";
import { CutoutAssetSlot } from "../shared/CutoutAssetSlot";
import { SceneFrame } from "../shared/SceneFrame";
import type { StatisticsSceneConfig } from "../types";

export interface StatisticsSceneProps {
  readonly config: StatisticsSceneConfig;
  readonly logoPublicPath?: string;
}

/**
 * High-impact numeric and data storytelling scene anchored around monumental
 * Cairo numerals, open whitespace, and torn-paper contrast.
 */
export const StatisticsScene: React.FC<StatisticsSceneProps> = ({
  config,
  logoPublicPath,
}) => {
  const direction = config.direction ?? DEFAULT_TEXT_DIRECTION;
  const layout = config.layout ?? "hero-figure";

  const backdropSlot = (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        top: 520,
        left: 0,
        right: 0,
        zIndex: Z_INDEX.shapes,
        pointerEvents: "none",
      }}
    >
      <TornPaperEdge
        edge="top"
        color="surfaceElevated"
        thickness={24}
        amplitude={12}
        segments={44}
        seed={204}
      />
      <div
        style={{
          height: 360,
          backgroundColor: BRAND_COLORS.paperLighter,
        }}
      />
      <TornPaperEdge
        edge="bottom"
        color="surfaceElevated"
        thickness={24}
        amplitude={12}
        segments={44}
        seed={219}
        strokeColor="subtle"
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
        gap: SPACING[6],
      }}
    >
      {/* Top editorial heading */}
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
          fontSize={48}
          lineHeight={1.25}
          emphasis={config.emphasis}
          animation={config.animation}
          maxWidth="100%"
        >
          {config.headline}
        </Headline>
      </div>

      {/* Central monumental numeric focal block */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: SPACING[4],
          padding: `${SPACING[6]}px 0`,
        }}
      >
        <StatNumber
          value={config.statValue}
          prefix={config.statPrefix}
          suffix={config.statSuffix}
          variant="hero"
          color="accent"
          fontSize={164}
          numeralSystem={config.numeralSystem ?? "preserve"}
          direction={direction}
          align="center"
          animation={config.animation}
          maxWidth="100%"
        />

        <StatLabel
          direction={direction}
          align="center"
          color="primary"
          fontSize={38}
          maxWidth="100%"
        >
          {config.statLabel}
        </StatLabel>

        <Divider
          variant="accent"
          color="medium"
          length={260}
          thickness="regular"
        />
      </div>

      {/* Supporting narrative, secondary metrics, or cutout visual */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: SPACING[5],
        }}
      >
        {layout === "split-metrics" &&
        config.secondaryMetrics &&
        config.secondaryMetrics.length > 0 ? (
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: SPACING[4],
            }}
          >
            {config.secondaryMetrics.map((metric, index) => (
              <StatisticCard
                key={index}
                value={metric.value}
                prefix={metric.prefix}
                suffix={metric.suffix}
                label={metric.label}
                numeralSystem={metric.numeralSystem}
                statVariant="figure"
                statSize={68}
                padding={5}
                direction={direction}
                style={{ flex: 1 }}
              />
            ))}
          </div>
        ) : layout === "cutout-stat" && config.asset ? (
          <div style={{ display: "flex", justifyContent: "center" }}>
            <CutoutAssetSlot
              asset={config.asset}
              width="78%"
              height={280}
              rotation={config.asset.rotation ?? 1.4}
              direction={direction}
            />
          </div>
        ) : config.supportingText ? (
          <PaperCutout
            edges={["top", "bottom"]}
            color="surface"
            padding={6}
            tearDepth={10}
            seed={241}
            shadow="subtle"
          >
            <BodyText
              direction={direction}
              align="center"
              color="primary"
              fontSize={30}
              lineHeight={1.6}
              maxWidth="100%"
            >
              {config.supportingText}
            </BodyText>
          </PaperCutout>
        ) : null}

        {config.source ? (
          <SourceText
            direction={direction}
            align="center"
            prefix="المصدر:"
            fontSize={22}
            maxWidth="100%"
          >
            {config.source.url
              ? `${config.source.name} (${config.source.url})`
              : config.source.name}
          </SourceText>
        ) : null}
      </div>
    </SceneFrame>
  );
};
