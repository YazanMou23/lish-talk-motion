import React, { type CSSProperties, type ReactNode } from "react";
import { Img, staticFile } from "remotion";
import {
  DEFAULT_TEXT_DIRECTION,
  getLayoutProfile,
  getLogoPlacement,
  type LayoutProfileId,
  type TextDirection,
} from "../../brand";
import { PaperBackground } from "../../components/backgrounds";
import type { SceneBackgroundConfig } from "../types";

export interface SceneFrameProps {
  readonly children: ReactNode;
  readonly background?: SceneBackgroundConfig;
  readonly layoutProfile?: LayoutProfileId;
  readonly direction?: TextDirection;
  /** Optional decorative background elements rendered behind the safe-area stage */
  readonly backdropSlot?: ReactNode;
  /** Optional real logo image path inside `public/` (never renders a fake logo when omitted) */
  readonly logoPublicPath?: string;
  readonly contentStyle?: CSSProperties;
  readonly sceneType: string;
  readonly sceneId: string;
}

/**
 * Shared safe-area stage for all LISH.TALK scenes.
 *
 * - Renders `PaperBackground` with centralized brand color & deterministic grain.
 * - Reserves the top-right logo band (`logoArea.contentTopOffset`) and bottom
 *   caption/UI safe area (`bottomSafeArea`) automatically from `src/brand/layout.ts`.
 * - If a verified real logo path is passed via `logoPublicPath`, mounts it in
 *   the exact `LOGO_SPEC` top-right box with `objectFit: "contain"`.
 */
export const SceneFrame: React.FC<SceneFrameProps> = ({
  children,
  background,
  layoutProfile = "vertical",
  direction = DEFAULT_TEXT_DIRECTION,
  backdropSlot,
  logoPublicPath,
  contentStyle,
  sceneType,
  sceneId,
}) => {
  const layout = getLayoutProfile(layoutProfile);
  const logoPlacement = getLogoPlacement(layoutProfile);

  return (
    <PaperBackground
      color={background?.color ?? "canvas"}
      textureIntensity={background?.textureIntensity ?? 0.34}
      textureVariant={background?.textureVariant ?? "warm"}
      textureSeed={background?.textureSeed ?? 17}
      vignette={background?.vignette ?? true}
      direction={direction}
      fullFrame
    >
      {/* Optional scene-specific full-bleed collage layers behind safe-area content */}
      {backdropSlot}

      {/* Real brand logo slot (only rendered when a verified logo asset path is provided) */}
      {logoPublicPath ? (
        <div
          style={{
            position: "absolute",
            top: logoPlacement.top,
            right: logoPlacement.right,
            maxWidth: logoPlacement.maxWidth,
            maxHeight: logoPlacement.maxHeight,
            zIndex: logoPlacement.zIndex,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          <Img
            src={staticFile(logoPublicPath)}
            alt="LISH.TALK"
            style={{
              maxWidth: logoPlacement.maxWidth,
              maxHeight: logoPlacement.maxHeight,
              width: "auto",
              height: "auto",
              objectFit: logoPlacement.objectFit,
              display: "block",
            }}
          />
        </div>
      ) : null}

      {/* Safe-area stage respecting top logo band, outer margins, and bottom 320px UI zone */}
      <div
        dir={direction}
        data-lt-scene-type={sceneType}
        data-lt-scene-id={sceneId}
        style={{
          position: "absolute",
          top: layout.logoArea.contentTopOffset,
          right: layout.safeArea.right,
          left: layout.safeArea.left,
          width: layout.contentWidth,
          height: layout.primaryContentHeight,
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
          ...contentStyle,
        }}
      >
        {children}
      </div>
    </PaperBackground>
  );
};
