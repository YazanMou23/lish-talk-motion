import React, { useId, type CSSProperties } from "react";
import { AbsoluteFill } from "remotion";
import { BRAND_COLORS, Z_INDEX } from "../../brand";

export type PaperTextureVariant = "fine" | "warm" | "fibrous";

export interface PaperTextureProps {
  /** Texture visibility intensity from `0` (disabled) to `1` (strong); defaults to `0.32` */
  readonly intensity?: number;
  /** Surface grain style */
  readonly variant?: PaperTextureVariant;
  /** Deterministic SVG `feTurbulence` seed so rendering never varies across frames */
  readonly seed?: number;
  /** When `true`, mounts as a Remotion `<AbsoluteFill>`; when `false`, fills the positioned parent */
  readonly fullFrame?: boolean;
  readonly className?: string;
  readonly style?: CSSProperties;
}

const VARIANT_CONFIG: Readonly<
  Record<
    PaperTextureVariant,
    {
      readonly baseFrequency: string;
      readonly numOctaves: number;
      readonly maxOpacity: number;
      readonly fiberOpacity: number;
    }
  >
> = {
  fine: {
    baseFrequency: "0.78",
    numOctaves: 3,
    maxOpacity: 0.14,
    fiberOpacity: 0.04,
  },
  warm: {
    baseFrequency: "0.52",
    numOctaves: 4,
    maxOpacity: 0.16,
    fiberOpacity: 0.06,
  },
  fibrous: {
    baseFrequency: "0.38 0.95",
    numOctaves: 4,
    maxOpacity: 0.18,
    fiberOpacity: 0.1,
  },
};

/**
 * Deterministic procedural SVG paper texture overlay.
 * Requires zero external image files and renders identically across Remotion frames.
 */
export const PaperTexture: React.FC<PaperTextureProps> = ({
  intensity = 0.32,
  variant = "warm",
  seed = 17,
  fullFrame = false,
  className,
  style,
}) => {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const filterId = `lt-paper-grain-${safeId}`;
  const patternId = `lt-paper-fibers-${safeId}`;

  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  if (clampedIntensity === 0) {
    return null;
  }

  const preset = VARIANT_CONFIG[variant];
  const grainOpacity = Number((clampedIntensity * preset.maxOpacity).toFixed(3));
  const fiberOpacity = Number(
    (clampedIntensity * preset.fiberOpacity).toFixed(3),
  );

  const layerStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: Z_INDEX.texture,
    overflow: "hidden",
    ...style,
  };

  const svgContent = (
    <svg
      width="100%"
      height="100%"
      aria-hidden="true"
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <defs>
        <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={preset.baseFrequency}
            numOctaves={preset.numOctaves}
            seed={seed}
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix type="saturate" values="0" in="noise" result="mono" />
        </filter>
        <pattern
          id={patternId}
          width="120"
          height="120"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 14 22 L 26 20 M 64 12 L 78 16 M 92 48 L 106 44 M 28 74 L 44 79 M 70 96 L 88 92 M 10 108 L 22 104"
            stroke={BRAND_COLORS.ink}
            strokeWidth="0.7"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="42" cy="36" r="0.8" fill={BRAND_COLORS.ink} />
          <circle cx="96" cy="82" r="0.7" fill={BRAND_COLORS.ink} />
          <circle cx="18" cy="64" r="0.6" fill={BRAND_COLORS.ink} />
        </pattern>
      </defs>

      <rect
        width="100%"
        height="100%"
        filter={`url(#${filterId})`}
        opacity={grainOpacity}
        style={{ mixBlendMode: "multiply" }}
      />
      <rect
        width="100%"
        height="100%"
        fill={`url(#${patternId})`}
        opacity={fiberOpacity}
      />
    </svg>
  );

  if (fullFrame) {
    return (
      <AbsoluteFill className={className} style={layerStyle}>
        {svgContent}
      </AbsoluteFill>
    );
  }

  return (
    <div className={className} style={layerStyle}>
      {svgContent}
    </div>
  );
};
