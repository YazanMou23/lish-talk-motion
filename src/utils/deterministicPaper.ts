/**
 * Deterministic Paper & Torn-Edge Geometry Utilities
 *
 * Uses pure integer hashing (never `Math.random()`) so every torn paper edge
 * and paper cutout renders identically across Remotion frames and machines.
 */

export type PaperEdgeSide = "top" | "right" | "bottom" | "left";

/**
 * Deterministic hash returning a stable floating-point number in `[0, 1]`.
 */
export const deterministicUnit = (seed: number, index: number): number => {
  let state = (Math.imul(seed | 0, 374761393) + Math.imul(index | 0, 668265263)) | 0;
  state = Math.imul(state ^ (state >>> 13), 1274126177);
  state = state ^ (state >>> 16);
  return (state >>> 0) / 4294967295;
};

/**
 * Generates an organic multi-frequency tear offset in `[0, 1]` for point `i`
 * out of `segments`, tapering gently toward the start and end corners.
 */
export const deterministicTearOffset = (
  seed: number,
  index: number,
  segments: number,
): number => {
  if (index <= 0 || index >= segments) {
    return 0.25;
  }

  const macro = deterministicUnit(seed, Math.floor(index / 3));
  const micro = deterministicUnit(seed + 97, index);
  const fine = deterministicUnit(seed + 313, index * 2 + 1);
  const blended = macro * 0.45 + micro * 0.35 + fine * 0.2;

  return Math.max(0.05, Math.min(0.98, blended));
};

export interface TornEdgePathOptions {
  readonly edge: PaperEdgeSide;
  readonly viewBoxWidth: number;
  readonly viewBoxHeight: number;
  readonly amplitude: number;
  readonly segments: number;
  readonly seed: number;
}

export interface TornEdgePaths {
  /** Closed SVG path filling the paper side of the edge strip */
  readonly fillPath: string;
  /** Open SVG polyline path along only the torn deckled edge (for optional stroke) */
  readonly strokePath: string;
}

const fmt = (value: number): string => value.toFixed(2);

/**
 * Builds deterministic SVG fill and deckled-edge stroke paths for `TornPaperEdge`.
 */
export const buildTornEdgePaths = ({
  edge,
  viewBoxWidth,
  viewBoxHeight,
  amplitude,
  segments,
  seed,
}: TornEdgePathOptions): TornEdgePaths => {
  const safeSegments = Math.max(6, Math.round(segments));
  const clampedAmp = Math.max(
    1,
    Math.min(
      amplitude,
      edge === "top" || edge === "bottom" ? viewBoxHeight - 1 : viewBoxWidth - 1,
    ),
  );

  const edgePoints: Array<{ x: number; y: number }> = [];

  if (edge === "top" || edge === "bottom") {
    for (let i = 0; i <= safeSegments; i += 1) {
      const x = (i / safeSegments) * viewBoxWidth;
      const offset = deterministicTearOffset(seed, i, safeSegments) * clampedAmp;
      const y = edge === "top" ? offset : viewBoxHeight - offset;
      edgePoints.push({ x, y });
    }
  } else {
    for (let i = 0; i <= safeSegments; i += 1) {
      const y = (i / safeSegments) * viewBoxHeight;
      const offset = deterministicTearOffset(seed, i, safeSegments) * clampedAmp;
      const x = edge === "left" ? offset : viewBoxWidth - offset;
      edgePoints.push({ x, y });
    }
  }

  const strokeCommands = edgePoints
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${fmt(pt.x)} ${fmt(pt.y)}`)
    .join(" ");

  let fillPath: string;
  switch (edge) {
    case "top":
      fillPath = `${strokeCommands} L ${fmt(viewBoxWidth)} ${fmt(viewBoxHeight)} L 0 ${fmt(viewBoxHeight)} Z`;
      break;
    case "bottom":
      fillPath = `M 0 0 L ${fmt(viewBoxWidth)} 0 L ${fmt(viewBoxWidth)} ${fmt(edgePoints[edgePoints.length - 1].y)} ${edgePoints
        .slice()
        .reverse()
        .map((pt) => `L ${fmt(pt.x)} ${fmt(pt.y)}`)
        .join(" ")} Z`;
      break;
    case "left":
      fillPath = `${strokeCommands} L ${fmt(viewBoxWidth)} ${fmt(viewBoxHeight)} L ${fmt(viewBoxWidth)} 0 Z`;
      break;
    case "right":
      fillPath = `M 0 0 L ${fmt(edgePoints[0].x)} 0 ${edgePoints
        .map((pt) => `L ${fmt(pt.x)} ${fmt(pt.y)}`)
        .join(" ")} L 0 ${fmt(viewBoxHeight)} Z`;
      break;
  }

  return {
    fillPath,
    strokePath: strokeCommands,
  };
};

export interface CutoutClipPolygonOptions {
  readonly edges: readonly PaperEdgeSide[];
  readonly tearDepthPx: number;
  readonly segments: number;
  readonly seed: number;
}

/**
 * Generates a deterministic CSS `polygon(...)` clip-path string using
 * responsive percentages along the edge axis and crisp pixel insets along the
 * tear axis so `PaperCutout` scales cleanly to any container size at 1080x1920.
 */
export const buildCutoutClipPolygon = ({
  edges,
  tearDepthPx,
  segments,
  seed,
}: CutoutClipPolygonOptions): string => {
  const edgeSet = new Set<PaperEdgeSide>(edges);
  const safeSegments = Math.max(8, Math.round(segments));
  const depth = Math.max(2, tearDepthPx);
  const points: string[] = [];

  // Top edge (left -> right)
  if (edgeSet.has("top")) {
    for (let i = 0; i <= safeSegments; i += 1) {
      const pct = fmt((i / safeSegments) * 100);
      const y = fmt(deterministicTearOffset(seed + 11, i, safeSegments) * depth);
      points.push(`${pct}% ${y}px`);
    }
  } else {
    points.push("0% 0%", "100% 0%");
  }

  // Right edge (top -> bottom)
  if (edgeSet.has("right")) {
    for (let i = 1; i <= safeSegments; i += 1) {
      const pct = fmt((i / safeSegments) * 100);
      const xInset = fmt(
        deterministicTearOffset(seed + 29, i, safeSegments) * depth,
      );
      points.push(`calc(100% - ${xInset}px) ${pct}%`);
    }
  } else {
    points.push("100% 100%");
  }

  // Bottom edge (right -> left)
  if (edgeSet.has("bottom")) {
    for (let i = safeSegments - 1; i >= 0; i -= 1) {
      const pct = fmt((i / safeSegments) * 100);
      const yInset = fmt(
        deterministicTearOffset(seed + 53, i, safeSegments) * depth,
      );
      points.push(`${pct}% calc(100% - ${yInset}px)`);
    }
  } else {
    points.push("0% 100%");
  }

  // Left edge (bottom -> top)
  if (edgeSet.has("left")) {
    for (let i = safeSegments - 1; i >= 1; i -= 1) {
      const pct = fmt((i / safeSegments) * 100);
      const x = fmt(deterministicTearOffset(seed + 79, i, safeSegments) * depth);
      points.push(`${x}px ${pct}%`);
    }
  }

  return `polygon(${points.join(", ")})`;
};
