import React from "react";
import { PRIMARY_LAYOUT_PROFILE } from "../../brand";
import type { BaseTypographyProps } from "../../types";
import { TypographyBase } from "./TypographyBase";

export type SubheadlineProps = BaseTypographyProps;

/**
 * Secondary headline and section title (`TYPOGRAPHY_ROLES.subheadline` — Alexandria 700).
 */
export const Subheadline: React.FC<SubheadlineProps> = ({
  maxWidth = PRIMARY_LAYOUT_PROFILE.contentWidth,
  ...props
}) => {
  return (
    <TypographyBase
      role="subheadline"
      defaultAs="h3"
      defaultFontSize={40}
      maxWidth={maxWidth}
      {...props}
    />
  );
};
