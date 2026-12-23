import React from "react";
import { PRIMARY_LAYOUT_PROFILE } from "../../brand";
import type { BaseTypographyProps } from "../../types";
import { TypographyBase } from "./TypographyBase";

export type HeadlineProps = BaseTypographyProps;

/**
 * Major scene headline (`TYPOGRAPHY_ROLES.headline` — Alexandria 800).
 */
export const Headline: React.FC<HeadlineProps> = ({
  maxWidth = PRIMARY_LAYOUT_PROFILE.contentWidth,
  ...props
}) => {
  return (
    <TypographyBase
      role="headline"
      defaultAs="h2"
      defaultFontSize={54}
      maxWidth={maxWidth}
      {...props}
    />
  );
};
