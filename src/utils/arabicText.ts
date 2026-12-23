/**
 * LISH.TALK Arabic-First Text, Bidi & Measurement Utilities
 *
 * Design rules enforced here:
 * - Never reverse Arabic strings manually.
 * - Never split Arabic words into individual characters for rendering
 *   (preserves contextual shaping and ligatures).
 * - Preserve all punctuation, diacritics, and original text content verbatim.
 * - Rely on native Unicode bidi isolation (`dir` + `<bdi>`) for mixed
 *   Arabic/English and numeral rendering.
 */

import { DEFAULT_TEXT_DIRECTION, type TextDirection } from "../brand";
import type { NumeralSystem, TextAlignment } from "../types";

const ARABIC_CHAR_REGEX =
  /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

const LATIN_CHAR_REGEX = /[A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF]/;

/**
 * Matches contiguous Latin / German word runs (including umlauts, `ß`, and
 * internal spaces/hyphens/dots between Latin words or alphanumeric codes such
 * as `Bürgeramt`, `DB Navigator`, `§ 17`, `U-Bahn`, `2026`).
 */
const LATIN_RUN_REGEX =
  /[A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF][A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF0-9._/-]*(?:[ \u00A0]+[A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF][A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF0-9._/-]*)*/g;

const WESTERN_TO_ARABIC_INDIC: Readonly<Record<string, string>> = {
  "0": "٠",
  "1": "١",
  "2": "٢",
  "3": "٣",
  "4": "٤",
  "5": "٥",
  "6": "٦",
  "7": "٧",
  "8": "٨",
  "9": "٩",
};

const ARABIC_INDIC_TO_WESTERN: Readonly<Record<string, string>> = {
  "٠": "0",
  "١": "1",
  "٢": "2",
  "٣": "3",
  "٤": "4",
  "٥": "5",
  "٦": "6",
  "٧": "7",
  "٨": "8",
  "٩": "9",
  "۰": "0",
  "۱": "1",
  "۲": "2",
  "۳": "3",
  "۴": "4",
  "۵": "5",
  "۶": "6",
  "۷": "7",
  "۸": "8",
  "۹": "9",
};

export const containsArabic = (text: string): boolean => {
  return ARABIC_CHAR_REGEX.test(text);
};

export const containsLatin = (text: string): boolean => {
  return LATIN_CHAR_REGEX.test(text);
};

/**
 * Detects dominant text direction by inspecting the first strong directional
 * character, defaulting to LISH.TALK's Arabic-first RTL direction.
 */
export const detectTextDirection = (
  text: string,
  fallback: TextDirection = DEFAULT_TEXT_DIRECTION,
): TextDirection => {
  for (const char of text) {
    if (ARABIC_CHAR_REGEX.test(char)) {
      return "rtl";
    }
    if (LATIN_CHAR_REGEX.test(char)) {
      return "ltr";
    }
  }
  return fallback;
};

/**
 * Maps logical (`"start"`, `"end"`) and explicit alignments to concrete CSS
 * `textAlign` values based on active text direction.
 */
export const resolveTextAlign = (
  align: TextAlignment = "start",
  direction: TextDirection = DEFAULT_TEXT_DIRECTION,
): "left" | "right" | "center" => {
  if (align === "center") return "center";
  if (align === "left" || align === "right") return align;
  if (align === "start") {
    return direction === "rtl" ? "right" : "left";
  }
  return direction === "rtl" ? "left" : "right";
};

export interface BidiSegment {
  readonly text: string;
  readonly isolateLtr: boolean;
}

/**
 * Splits a string into native-shaping segments so embedded Latin/German
 * phrases inside RTL Arabic text can be wrapped in `<bdi dir="ltr">` without
 * splitting Arabic words, stripping punctuation, or reordering text.
 *
 * Invariant: `segmentBidiText(text).map((s) => s.text).join("") === text`.
 */
export const segmentBidiText = (
  text: string,
  baseDirection: TextDirection = DEFAULT_TEXT_DIRECTION,
): BidiSegment[] => {
  if (text.length === 0 || baseDirection !== "rtl" || !containsLatin(text)) {
    return [{ text, isolateLtr: false }];
  }

  const segments: BidiSegment[] = [];
  let cursor = 0;

  LATIN_RUN_REGEX.lastIndex = 0;
  let match = LATIN_RUN_REGEX.exec(text);

  while (match !== null) {
    const start = match.index;
    const matchedText = match[0];

    if (start > cursor) {
      segments.push({
        text: text.slice(cursor, start),
        isolateLtr: false,
      });
    }

    segments.push({
      text: matchedText,
      isolateLtr: true,
    });

    cursor = start + matchedText.length;
    match = LATIN_RUN_REGEX.exec(text);
  }

  if (cursor < text.length) {
    segments.push({
      text: text.slice(cursor),
      isolateLtr: false,
    });
  }

  return segments;
};

export interface HighlightSegment {
  readonly text: string;
  readonly highlighted: boolean;
}

const escapeRegex = (value: string): string => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

/**
 * Splits text into plain and highlighted phrase segments while keeping Arabic
 * words, diacritics, and punctuation completely intact.
 *
 * Invariant: `splitTextByHighlight(text, phrases).map((s) => s.text).join("") === text`.
 */
export const splitTextByHighlight = (
  text: string,
  phrases: string | readonly string[],
): HighlightSegment[] => {
  const list = (typeof phrases === "string" ? [phrases] : phrases)
    .map((phrase) => phrase.trim())
    .filter((phrase) => phrase.length > 0);

  if (text.length === 0 || list.length === 0) {
    return [{ text, highlighted: false }];
  }

  const uniqueSorted = Array.from(new Set(list)).sort(
    (a, b) => b.length - a.length,
  );
  const pattern = new RegExp(`(${uniqueSorted.map(escapeRegex).join("|")})`, "g");
  const parts = text.split(pattern);

  const segments: HighlightSegment[] = [];
  for (const part of parts) {
    if (part.length === 0) continue;
    segments.push({
      text: part,
      highlighted: uniqueSorted.includes(part),
    });
  }

  return segments;
};

export interface WordToken {
  readonly text: string;
  readonly isWhitespace: boolean;
  readonly wordIndex: number;
}

/**
 * Tokenizes text into whole words and whitespace (never individual characters)
 * to prepare for future word-level kinetic typography without harming Arabic
 * shaping or ligatures.
 */
export const splitWordsPreservingWhitespace = (text: string): WordToken[] => {
  if (text.length === 0) {
    return [];
  }

  const rawTokens = text.split(/(\s+)/);
  const tokens: WordToken[] = [];
  let wordIndex = 0;

  for (const token of rawTokens) {
    if (token.length === 0) continue;
    const isWhitespace = /^\s+$/.test(token);
    tokens.push({
      text: token,
      isWhitespace,
      wordIndex: isWhitespace ? -1 : wordIndex,
    });
    if (!isWhitespace) {
      wordIndex += 1;
    }
  }

  return tokens;
};

/**
 * Splits explicit newline-delimited text into lines while preserving content
 * and punctuation verbatim.
 */
export const prepareTextLines = (text: string): string[] => {
  return text.split(/\r?\n/);
};

export const toArabicIndicNumerals = (value: string | number): string => {
  return String(value).replace(
    /[0-9]/g,
    (digit) => WESTERN_TO_ARABIC_INDIC[digit] ?? digit,
  );
};

export const toWesternNumerals = (value: string | number): string => {
  return String(value).replace(
    /[٠-٩۰-۹]/g,
    (digit) => ARABIC_INDIC_TO_WESTERN[digit] ?? digit,
  );
};

/**
 * Formats numerals while preserving all punctuation and surrounding text.
 * Defaults to `"preserve"` so strings are not modified unless requested.
 */
export const formatNumeral = (
  value: string | number,
  system: NumeralSystem = "preserve",
): string => {
  const raw = String(value);
  if (system === "arabic-indic") return toArabicIndicNumerals(raw);
  if (system === "western") return toWesternNumerals(raw);
  return raw;
};

export interface TextMeasureOptions {
  readonly text: string;
  readonly fontFamily: string;
  readonly fontSize: number;
  readonly fontWeight?: number;
}

let cachedMeasureContext: CanvasRenderingContext2D | null | undefined;

const getMeasureContext = (): CanvasRenderingContext2D | null => {
  if (cachedMeasureContext !== undefined) {
    return cachedMeasureContext;
  }
  if (typeof document === "undefined") {
    cachedMeasureContext = null;
    return null;
  }
  const canvas = document.createElement("canvas");
  cachedMeasureContext = canvas.getContext("2d");
  return cachedMeasureContext;
};

/**
 * Measures approximate rendered width of a single line using browser Canvas 2D
 * metrics (falling back to a conservative average-advance heuristic outside DOM).
 */
export const measureTextWidth = ({
  text,
  fontFamily,
  fontSize,
  fontWeight = 400,
}: TextMeasureOptions): number => {
  if (text.length === 0) return 0;

  const ctx = getMeasureContext();
  if (ctx) {
    ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    return ctx.measureText(text).width;
  }

  const avgAdvanceRatio = containsArabic(text) ? 0.54 : 0.58;
  return text.length * fontSize * avgAdvanceRatio;
};

export interface EstimateLineCountOptions extends TextMeasureOptions {
  readonly maxWidth: number;
}

/**
 * Estimates wrapped line count by measuring whole words against `maxWidth`
 * while respecting explicit line breaks.
 */
export const estimateLineCount = ({
  text,
  maxWidth,
  fontFamily,
  fontSize,
  fontWeight = 400,
}: EstimateLineCountOptions): number => {
  if (text.trim().length === 0 || maxWidth <= 0) return 0;

  const explicitLines = prepareTextLines(text);
  let totalLines = 0;

  for (const line of explicitLines) {
    const words = line.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      totalLines += 1;
      continue;
    }

    let currentLine = words[0];
    totalLines += 1;

    for (let i = 1; i < words.length; i += 1) {
      const candidate = `${currentLine} ${words[i]}`;
      const width = measureTextWidth({
        text: candidate,
        fontFamily,
        fontSize,
        fontWeight,
      });

      if (width <= maxWidth) {
        currentLine = candidate;
      } else {
        currentLine = words[i];
        totalLines += 1;
      }
    }
  }

  return totalLines;
};

export interface FitFontSizeOptions {
  readonly text: string;
  readonly maxWidth: number;
  readonly minFontSize: number;
  readonly maxFontSize: number;
  readonly fontFamily: string;
  readonly fontWeight?: number;
}

/**
 * Computes the largest font size within `[minFontSize, maxFontSize]` that fits
 * a single-line string inside `maxWidth` without clipping.
 */
export const fitFontSizeToWidth = ({
  text,
  maxWidth,
  minFontSize,
  maxFontSize,
  fontFamily,
  fontWeight = 400,
}: FitFontSizeOptions): number => {
  if (text.trim().length === 0 || maxWidth <= 0) {
    return maxFontSize;
  }

  const widthAtMax = measureTextWidth({
    text,
    fontFamily,
    fontSize: maxFontSize,
    fontWeight,
  });

  if (widthAtMax <= maxWidth || widthAtMax === 0) {
    return maxFontSize;
  }

  const scaled = Math.floor((maxWidth / widthAtMax) * maxFontSize);
  return Math.max(minFontSize, Math.min(maxFontSize, scaled));
};
