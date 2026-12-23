import React, { type CSSProperties, type ReactNode } from "react";
import {
  DEFAULT_TEXT_DIRECTION,
  TYPOGRAPHY_ROLES,
  type TextDirection,
  type TypographyRoleKey,
} from "../../brand";
import type {
  BaseTypographyProps,
  TypographyElementTag,
  WordEmphasisConfig,
} from "../../types";
import {
  prepareTextLines,
  resolveTextAlign,
  segmentBidiText,
  splitTextByHighlight,
} from "../../utils";
import { HighlightText } from "./HighlightText";
import { resolveSemanticTextColor } from "./resolveColor";

export interface TypographyBaseProps extends BaseTypographyProps {
  readonly role: TypographyRoleKey;
  readonly defaultAs: TypographyElementTag;
  readonly defaultFontSize: number;
}

const renderPlainTextWithBidi = (
  text: string,
  direction: TextDirection,
  isolateBidi: boolean,
  keyPrefix: string,
): ReactNode => {
  if (!isolateBidi) {
    return text;
  }

  const segments = segmentBidiText(text, direction);
  if (segments.length === 1 && !segments[0].isolateLtr) {
    return text;
  }

  return segments.map((segment, index) =>
    segment.isolateLtr ? (
      <bdi
        key={`${keyPrefix}-b-${index}`}
        dir="ltr"
        style={{ unicodeBidi: "isolate" }}
      >
        {segment.text}
      </bdi>
    ) : (
      <React.Fragment key={`${keyPrefix}-t-${index}`}>
        {segment.text}
      </React.Fragment>
    ),
  );
};

const renderFormattedString = (
  text: string,
  direction: TextDirection,
  isolateBidi: boolean,
  emphasis?: WordEmphasisConfig,
): ReactNode => {
  const lines = prepareTextLines(text);

  return lines.map((line, lineIndex) => {
    const lineKey = `l-${lineIndex}`;
    const lineContent =
      emphasis && emphasis.phrases.length > 0
        ? splitTextByHighlight(line, emphasis.phrases).map((segment, idx) =>
            segment.highlighted ? (
              <HighlightText
                key={`${lineKey}-h-${idx}`}
                variant={emphasis.variant ?? "marker"}
                color={emphasis.color}
                direction={direction}
                isolateBidi={isolateBidi}
              >
                {segment.text}
              </HighlightText>
            ) : (
              <React.Fragment key={`${lineKey}-p-${idx}`}>
                {renderPlainTextWithBidi(
                  segment.text,
                  direction,
                  isolateBidi,
                  `${lineKey}-p-${idx}`,
                )}
              </React.Fragment>
            ),
          )
        : renderPlainTextWithBidi(line, direction, isolateBidi, lineKey);

    return (
      <React.Fragment key={lineKey}>
        {lineIndex > 0 ? <br /> : null}
        {lineContent}
      </React.Fragment>
    );
  });
};

const formatChildren = (
  children: ReactNode,
  direction: TextDirection,
  isolateBidi: boolean,
  emphasis?: WordEmphasisConfig,
): ReactNode => {
  if (typeof children === "string") {
    return renderFormattedString(children, direction, isolateBidi, emphasis);
  }

  if (Array.isArray(children)) {
    return children.map((child, index) => (
      <React.Fragment key={index}>
        {typeof child === "string"
          ? renderFormattedString(child, direction, isolateBidi, emphasis)
          : child}
      </React.Fragment>
    ));
  }

  return children;
};

/**
 * Shared internal typography primitive backed directly by `TYPOGRAPHY_ROLES`
 * and brand tokens so no typography constants are duplicated across components.
 */
export const TypographyBase: React.FC<TypographyBaseProps> = ({
  role,
  defaultAs,
  defaultFontSize,
  children,
  as,
  direction = DEFAULT_TEXT_DIRECTION,
  align = "start",
  color = "primary",
  fontSize,
  fontWeight,
  lineHeight,
  maxWidth,
  isolateBidi = true,
  emphasis,
  animation,
  className,
  style,
}) => {
  const roleToken = TYPOGRAPHY_ROLES[role];
  const Component = as ?? defaultAs;
  const resolvedAlign = resolveTextAlign(align, direction);

  const computedStyle: CSSProperties = {
    margin: 0,
    fontFamily: roleToken.fontFamily,
    fontWeight: fontWeight ?? roleToken.fontWeight,
    fontSize: fontSize ?? defaultFontSize,
    lineHeight: lineHeight ?? roleToken.lineHeight,
    letterSpacing: roleToken.letterSpacing,
    color: resolveSemanticTextColor(color),
    direction,
    textAlign: resolvedAlign,
    unicodeBidi: "isolate",
    overflowWrap: "break-word",
    ...(maxWidth !== undefined ? { maxWidth, width: "100%" } : {}),
    ...style,
  };

  return (
    <Component
      dir={direction}
      className={className}
      style={computedStyle}
      data-lt-role={role}
      data-lt-animation={animation?.preset ?? "none"}
    >
      {formatChildren(children, direction, isolateBidi, emphasis)}
    </Component>
  );
};
