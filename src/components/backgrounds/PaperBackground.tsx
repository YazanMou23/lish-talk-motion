import React, { type CSSProperties, type ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import {
  BRAND_ALPHA_COLORS,
  DEFAULT_TEXT_DIRECTION,
  Z_INDEX,
  type TextDirection,
} from "../../brand";
import { resolveSurfaceColor, type VisualSurfaceColor } from "../../utils";
import { PaperTexture, type PaperTextureVariant } from "./PaperTexture";

export interface PaperBackgroundProps {
  readonly children?: ReactNode;
  /** Semantic surface or brand paper color; defaults to `"canvas"` (`#EFE6D2`) */
  readonly color?: VisualSurfaceColor;
  /** Procedural paper grain intensity (`0` to `1`); defaults to `0.32` */
  readonly textureIntensity?: number;
  /** Grain pattern profile */
  readonly textureVariant?: PaperTextureVariant;
  /** Deterministic SVG noise seed */
  readonly textureSeed?: number;
  /** Adds subtle editorial perimeter shading derived from pure ink scrim */
  readonly vignette?: boolean;
  /** When `true`, renders inside Remotion `<AbsoluteFill>`; when `false`, renders as a relative container */
  readonly fullFrame?: boolean;
  readonly direction?: TextDirection;
  readonly className?: string;
  readonly style?: CSSProperties;
}

/**
 * Primary LISH.TALK warm paper background supporting both full-frame Remotion
 * canvases and scoped container layouts with deterministic procedural texture.
 */
export const PaperBackground: React.FC<PaperBackgroundProps> = ({
  children,
  color = "canvas",
  textureIntensity = 0.32,
  textureVariant = "warm",
  textureSeed = 17,
  vignette = true,
  fullFrame = true,
  direction = DEFAULT_TEXT_DIRECTION,
  className,
  style,
}) => {
  const backgroundColor = resolveSurfaceColor(color);

  const containerStyle: CSSProperties = {
    backgroundColor,
    overflow: "hidden",
    ...(fullFrame ? {} : { position: "relative" }),
    ...style,
  };

  const innerContent = (
    <>
      {vignette ? (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: Z_INDEX.background,
            background: `radial-gradient(ellipse at center, transparent 58%, ${BRAND_ALPHA_COLORS.inkScrim} 100%)`,
          }}
        />
      ) : null}

      <PaperTexture
        intensity={textureIntensity}
        variant={textureVariant}
        seed={textureSeed}
      />

      {children !== undefined ? (
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            zIndex: Z_INDEX.content,
          }}
        >
          {children}
        </div>
      ) : null}
    </>
  );

  if (fullFrame) {
    return (
      <AbsoluteFill
        dir={direction}
        className={className}
        style={containerStyle}
        data-lt-component="PaperBackground"
      >
        {innerContent}
      </AbsoluteFill>
    );
  }

  return (
    <div
      dir={direction}
      className={className}
      style={containerStyle}
      data-lt-component="PaperBackground"
    >
      {innerContent}
    </div>
  );
};
