import React, { type CSSProperties } from "react";
import { Img, staticFile } from "remotion";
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
import { PaperSurface } from "../../components/backgrounds";
import { SupportingText } from "../../components/typography";
import type { CutoutAssetSpec } from "../types";

export interface CutoutAssetSlotProps {
  readonly asset: CutoutAssetSpec;
  readonly width: number | string;
  readonly height: number;
  readonly rotation?: number;
  readonly direction?: TextDirection;
  readonly style?: CSSProperties;
}

const KIND_BADGE_LABELS: Readonly<
  Record<NonNullable<CutoutAssetSpec["kind"]>, string>
> = {
  document: "CUTOUT SLOT · DOCUMENT PNG/WEBP",
  object: "CUTOUT SLOT · PHOTO OBJECT PNG/WEBP",
  "archival-photo": "CUTOUT SLOT · ARCHIVAL PHOTO",
  metaphor: "CUTOUT SLOT · COLLAGE METAPHOR",
};

/**
 * Asset-ready photographic cutout slot.
 *
 * - When `asset.publicPath` is configured, renders the real transparent PNG/WebP
 *   using Remotion `<Img>` with `objectFit: "contain"` (preserving aspect ratio)
 *   and a paper-collage drop shadow.
 * - When `asset.publicPath` is absent, renders a clearly identifiable neutral
 *   studio placeholder — never pretending to be an official document or real photo.
 */
export const CutoutAssetSlot: React.FC<CutoutAssetSlotProps> = ({
  asset,
  width,
  height,
  rotation,
  direction = DEFAULT_TEXT_DIRECTION,
  style,
}) => {
  const angle = rotation ?? asset.rotation ?? 0;

  if (asset.publicPath) {
    return (
      <div
        style={{
          position: "relative",
          width,
          height,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: angle !== 0 ? `rotate(${angle}deg)` : undefined,
          filter: `drop-shadow(0 14px 20px ${BRAND_ALPHA_COLORS.inkBorderStrong})`,
          ...style,
        }}
        data-lt-asset-slot={asset.id}
        data-lt-asset-state="loaded-path"
      >
        <Img
          src={staticFile(asset.publicPath)}
          alt={asset.label}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            width: "auto",
            height: "auto",
            objectFit: "contain",
            display: "block",
          }}
        />
      </div>
    );
  }

  const kindBadge = KIND_BADGE_LABELS[asset.kind ?? "object"];

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        transform: angle !== 0 ? `rotate(${angle}deg)` : undefined,
        filter: `drop-shadow(0 10px 18px ${BRAND_ALPHA_COLORS.inkBorder})`,
        ...style,
      }}
      data-lt-asset-slot={asset.id}
      data-lt-asset-state="placeholder"
    >
      <PaperSurface
        color="surfaceElevated"
        padding={5}
        radius="md"
        borderWidth="none"
        textureIntensity={0.22}
        direction={direction}
        style={{
          width: "100%",
          height: "100%",
          border: `${BORDER_WIDTHS.regular}px dashed ${SEMANTIC_COLORS.border.medium}`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            width: "100%",
            minHeight: Math.max(120, height - SPACING[12]),
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            gap: SPACING[3],
            padding: `${SPACING[2]}px 0`,
          }}
        >
          {/* Neutral studio registration tag */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: SPACING[2],
              padding: `${SPACING[1]}px ${SPACING[3]}px`,
              borderRadius: RADII.pill,
              backgroundColor: SEMANTIC_COLORS.background.canvas,
              border: `${BORDER_WIDTHS.hairline}px solid ${SEMANTIC_COLORS.border.medium}`,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: SPACING[2],
                height: SPACING[2],
                borderRadius: RADII.pill,
                backgroundColor: BRAND_COLORS.logoOrange,
                flexShrink: 0,
              }}
            />
            <SupportingText
              direction="ltr"
              align="center"
              fontSize={15}
              color="muted"
              maxWidth="100%"
              style={{ letterSpacing: "0.05em" }}
            >
              {kindBadge}
            </SupportingText>
          </div>

          {/* Neutral crop crosshair icon (explicitly non-representational) */}
          <svg
            width={44}
            height={44}
            viewBox="0 0 44 44"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            style={{ display: "block", flexShrink: 0, opacity: 0.45 }}
          >
            <path
              d="M2 12V2H12M32 2H42V12M42 32V42H32M12 42H2V32"
              fill="none"
              stroke={BRAND_COLORS.ink}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <line
              x1={22}
              y1={14}
              x2={22}
              y2={30}
              stroke={BRAND_COLORS.ink}
              strokeWidth={1.5}
            />
            <line
              x1={14}
              y1={22}
              x2={30}
              y2={22}
              stroke={BRAND_COLORS.ink}
              strokeWidth={1.5}
            />
          </svg>

          {/* Intended real asset description */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: SPACING[1],
              width: "100%",
            }}
          >
            {asset.caption ? (
              <SupportingText
                direction={direction}
                align="center"
                fontSize={24}
                color="primary"
                maxWidth="100%"
              >
                {asset.caption}
              </SupportingText>
            ) : null}
            <SupportingText
              direction="ltr"
              align="center"
              fontSize={17}
              color="muted"
              maxWidth="100%"
            >
              {`Placeholder: ${asset.label}`}
            </SupportingText>
          </div>
        </div>
      </PaperSurface>
    </div>
  );
};
