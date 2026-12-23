import React from "react";
import { PRIMARY_LAYOUT_PROFILE } from "../../brand";
import type { BaseTypographyProps } from "../../types";
import { TypographyBase } from "./TypographyBase";

export interface SourceTextProps extends BaseTypographyProps {
  /** Optional localized prefix rendered before the source text (e.g. `"المصدر:"`) */
  readonly prefix?: string;
}

/**
 * Citation, attribution footnote, and source reference (`TYPOGRAPHY_ROLES.source` — IBM Plex Sans Arabic 400).
 */
export const SourceText: React.FC<SourceTextProps> = ({
  prefix,
  children,
  color = "muted",
  maxWidth = PRIMARY_LAYOUT_PROFILE.contentWidth,
  style,
  ...props
}) => {
  const content =
    prefix !== undefined ? (
      <>
        <strong style={{ fontWeight: 600 }}>{prefix}</strong> {children}
      </>
    ) : (
      children
    );

  return (
    <TypographyBase
      role="source"
      defaultAs="cite"
      defaultFontSize={24}
      color={color}
      maxWidth={maxWidth}
      style={{ fontStyle: "normal", display: "block", ...style }}
      {...props}
    >
      {content}
    </TypographyBase>
  );
};
