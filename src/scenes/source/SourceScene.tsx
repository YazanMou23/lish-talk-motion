import React from "react";
import {
  BORDER_WIDTHS,
  BRAND_COLORS,
  DEFAULT_TEXT_DIRECTION,
  RADII,
  SEMANTIC_COLORS,
  SPACING,
} from "../../brand";
import {
  PaperLayer,
  PaperSurface,
  TornPaperEdge,
} from "../../components/backgrounds";
import { Divider } from "../../components/shapes";
import {
  BodyText,
  Headline,
  SourceText,
  Subheadline,
  SupportingText,
} from "../../components/typography";
import { SceneFrame } from "../shared/SceneFrame";
import type { SourceSceneConfig } from "../types";

export interface SourceSceneProps {
  readonly config: SourceSceneConfig;
  readonly logoPublicPath?: string;
}

/**
 * Clean, authoritative archival reference scene with dedicated configurable
 * slots for official source names, LTR-isolated URLs, and verification notes.
 */
export const SourceScene: React.FC<SourceSceneProps> = ({
  config,
  logoPublicPath,
}) => {
  const direction = config.direction ?? DEFAULT_TEXT_DIRECTION;
  const layout = config.layout ?? "archival-sheet";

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
      {/* Calm editorial header */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: SPACING[4],
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            alignSelf: "flex-start",
            gap: SPACING[3],
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: SPACING[4],
              height: SPACING[4],
              borderRadius: RADII.pill,
              backgroundColor: BRAND_COLORS.accentRed,
            }}
          />
          <SupportingText
            direction={direction}
            color="accent"
            fontSize={28}
            maxWidth="100%"
          >
            {config.eyebrow ?? "المصادر الرسمية"}
          </SupportingText>
        </div>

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
            fontSize={30}
            lineHeight={1.6}
            maxWidth="100%"
          >
            {config.supportingText}
          </BodyText>
        ) : null}
      </div>

      {/* Archival source dossier */}
      {layout === "source-list" ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: SPACING[4],
          }}
        >
          {config.sources.map((item, index) => (
            <PaperSurface
              key={index}
              color="surfaceElevated"
              padding={5}
              radius="md"
              borderColor="medium"
              elevation="subtle"
              direction={direction}
              style={{
                borderRight:
                  direction === "rtl"
                    ? `${BORDER_WIDTHS.accentBar}px solid ${BRAND_COLORS.ink}`
                    : undefined,
                borderLeft:
                  direction === "ltr"
                    ? `${BORDER_WIDTHS.accentBar}px solid ${BRAND_COLORS.ink}`
                    : undefined,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: SPACING[2],
                }}
              >
                <Subheadline direction={direction} fontSize={30} maxWidth="100%">
                  {item.name}
                </Subheadline>
                {item.url ? (
                  <SupportingText
                    direction="ltr"
                    align={direction === "rtl" ? "right" : "left"}
                    color="accent"
                    fontSize={24}
                    maxWidth="100%"
                  >
                    {item.url}
                  </SupportingText>
                ) : null}
                {item.note ? (
                  <SourceText direction={direction} fontSize={22} maxWidth="100%">
                    {item.note}
                  </SourceText>
                ) : null}
              </div>
            </PaperSurface>
          ))}
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <PaperLayer
            color="surfaceElevated"
            backingColor="paper"
            backingOffsetX={SPACING[3]}
            backingOffsetY={SPACING[3]}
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
              {config.sources.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: SPACING[2],
                  }}
                >
                  {index > 0 ? (
                    <Divider
                      color="subtle"
                      thickness="hairline"
                      spacing={2}
                    />
                  ) : null}

                  <SupportingText
                    direction={direction}
                    color="muted"
                    fontSize={21}
                    maxWidth="100%"
                  >
                    {`مرجع رسمي قابل للتحديث #${index + 1}`}
                  </SupportingText>

                  <Subheadline
                    direction={direction}
                    color="primary"
                    fontSize={34}
                    maxWidth="100%"
                  >
                    {item.name}
                  </Subheadline>

                  {item.url ? (
                    <div
                      style={{
                        display: "inline-flex",
                        alignSelf: "flex-start",
                        padding: `${SPACING[2]}px ${SPACING[4]}px`,
                        borderRadius: RADII.sm,
                        backgroundColor: SEMANTIC_COLORS.background.canvas,
                        border: `${BORDER_WIDTHS.hairline}px solid ${SEMANTIC_COLORS.border.medium}`,
                      }}
                    >
                      <SupportingText
                        direction="ltr"
                        align="left"
                        color="accent"
                        fontSize={24}
                        maxWidth="100%"
                      >
                        {item.url}
                      </SupportingText>
                    </div>
                  ) : null}

                  {item.note ? (
                    <BodyText
                      direction={direction}
                      color="secondary"
                      fontSize={25}
                      lineHeight={1.5}
                      maxWidth="100%"
                    >
                      {item.note}
                    </BodyText>
                  ) : null}
                </div>
              ))}
            </div>
          </PaperLayer>
          <TornPaperEdge
            edge="bottom"
            color="surface"
            thickness={20}
            amplitude={10}
            segments={40}
            seed={411}
          />
        </div>
      )}

      {/* Editorial non-legal-advice / verification disclaimer */}
      {config.disclaimer ? (
        <div
          style={{
            paddingTop: SPACING[4],
            borderTop: `${BORDER_WIDTHS.hairline}px solid ${SEMANTIC_COLORS.border.medium}`,
          }}
        >
          <SourceText
            direction={direction}
            prefix="ملاحظة:"
            color="muted"
            fontSize={23}
            lineHeight={1.5}
            maxWidth="100%"
          >
            {config.disclaimer}
          </SourceText>
        </div>
      ) : null}
    </SceneFrame>
  );
};
