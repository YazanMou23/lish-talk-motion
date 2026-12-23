import React from "react";
import { PRIMARY_LAYOUT_PROFILE } from "../../brand";
import type { BaseTypographyProps } from "../../types";
import { TypographyBase } from "./TypographyBase";

export type StatLabelProps = BaseTypographyProps;

/**
 * Infographic label, metric unit, or stat caption (`TYPOGRAPHY_ROLES.statLabel` — Cairo 700).
 */
export const StatLabel: React.FC<StatLabelProps> = ({
  maxWidth = PRIMARY_LAYOUT_PROFILE.contentWidth,
  ...props
}) => {
  return (
    <TypographyBase
      role="statLabel"
      defaultAs="p"
      defaultFontSize={28}
      maxWidth={maxWidth}
      {...props}
    />
  );
};
