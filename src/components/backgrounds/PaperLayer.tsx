import React, { type CSSProperties, type ReactNode } from "react";
import {
  DEFAULT_TEXT_DIRECTION,
  SPACING,
  type BorderWidthKey,
  type RadiusKey,
  type SpacingKey,
  type TextDirection,
  type ZIndexKey,
} from "../../brand";
import {
  resolveBorderColor,
  resolveBorderWidth,
  resolveRadius,
  resolveSpacing,
  resolveSurfaceColor,
  resolveZIndex,
  type VisualBorderColor,
  type VisualSurfaceColor,
} from "../../utils";
import { PaperSurface } from "./PaperSurface";

export interface PaperLayerProps {
  readonly children?: ReactNode;
  /** Foreground paper sheet color; defaults to `"surfaceElevated"` (`#FBF7EC`) */
  readonly color?: VisualSurfaceColor;
  /** Optional stacked backing paper sheet color (e.g. `"ink"`, `"accentRed"`, `"paper"`) */
  readonly backingColor?: VisualSurfaceColor;
  /** Horizontal offset of the backing sheet in pixels; defaults to `SPACING[2]` (8px) */
  readonly backingOffsetX?: number;
  /** Vertical offset of the backing sheet in pixels; defaults to `SPACING[2]` (8px) */
  readonly backingOffsetY?: number;
  /** Subtle deterministic rotation angle (degrees) for the foreground sheet; defaults to `0` */
  readonly rotation?: number;
  /** Subtle deterministic rotation angle (degrees) for the backing sheet; defaults to `0` */
  readonly backingRotation?: number;
  readonly padding?: SpacingKey | number;
  readonly radius?: RadiusKey | number;
  readonly borderWidth?: BorderWidthKey | number | "none";
  readonly borderColor?: VisualBorderColor;
  readonly textureIntensity?: number;
  readonly textureSeed?: number;
  readonly zIndex?: ZIndexKey | number;
  readonly direction?: TextDirection;
  readonly className?: string;
  readonly style?: CSSProperties;
}

/**
 * Stacked editorial paper sheet component combining an optional offset backing
 * sheet with a textured foreground `PaperSurface`.
 */
export const PaperLayer: React.FC<PaperLayerProps> = ({
  children,
  color = "surfaceElevated",
  backingColor,
  backingOffsetX = SPACING[2],
  backingOffsetY = SPACING[2],
  rotation = 0,
  backingRotation = 0,
  padding = 6,
  radius = "md",
  borderWidth = "regular",
  borderColor = "strong",
  textureIntensity = 0.16,
  textureSeed = 53,
  zIndex = "content",
  direction = DEFAULT_TEXT_DIRECTION,
  className,
  style,
}) => {
  const resolvedRadius = resolveRadius(radius);
  const resolvedBorderWidth = resolveBorderWidth(borderWidth);
  const resolvedBorderColor = resolveBorderColor(borderColor);
  const resolvedZIndex = resolveZIndex(zIndex);

  const hasBacking = backingColor !== undefined;

  const wrapperStyle: CSSProperties = {
    position: "relative",
    zIndex: resolvedZIndex,
    ...(hasBacking
      ? {
          paddingRight: backingOffsetX > 0 ? backingOffsetX : 0,
          paddingLeft: backingOffsetX < 0 ? Math.abs(backingOffsetX) : 0,
          paddingBottom: backingOffsetY > 0 ? backingOffsetY : 0,
          paddingTop: backingOffsetY < 0 ? Math.abs(backingOffsetY) : 0,
        }
      : {}),
    ...style,
  };

  return (
    <div
      dir={direction}
      className={className}
      style={wrapperStyle}
      data-lt-component="PaperLayer"
    >
      {hasBacking ? (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: backingOffsetY >= 0 ? backingOffsetY : 0,
            left: backingOffsetX >= 0 ? backingOffsetX : 0,
            right: backingOffsetX >= 0 ? 0 : Math.abs(backingOffsetX),
            bottom: backingOffsetY >= 0 ? 0 : Math.abs(backingOffsetY),
            backgroundColor: resolveSurfaceColor(backingColor),
            borderRadius: resolvedRadius,
            border:
              resolvedBorderWidth > 0
                ? `${resolvedBorderWidth}px solid ${resolvedBorderColor}`
                : "none",
            transform:
              backingRotation !== 0
                ? `rotate(${backingRotation}deg)`
                : undefined,
            boxSizing: "border-box",
          }}
        />
      ) : null}

      <PaperSurface
        color={color}
        padding={resolveSpacing(padding)}
        radius={resolvedRadius}
        borderWidth={resolvedBorderWidth}
        borderColor={borderColor}
        textureIntensity={textureIntensity}
        textureSeed={textureSeed}
        direction={direction}
        style={{
          transform: rotation !== 0 ? `rotate(${rotation}deg)` : undefined,
        }}
      >
        {children}
      </PaperSurface>
    </div>
  );
};
