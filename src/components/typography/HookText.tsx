import React from "react";
import { PRIMARY_LAYOUT_PROFILE } from "../../brand";
import type { BaseTypographyProps } from "../../types";
import { TypographyBase } from "./TypographyBase";

export type HookTextProps = BaseTypographyProps;

/**
 * Opening hook and highest-hierarchy statement (`TYPOGRAPHY_ROLES.hook` — Alexandria 800).
 */
export const HookText: React.FC<HookTextProps> = ({
  maxWidth = PRIMARY_LAYOUT_PROFILE.contentWidth,
  ...props
}) => {
  return (
    <TypographyBase
      role="hook"
      defaultAs="h1"
      defaultFontSize={72}
      maxWidth={maxWidth}
      {...props}
    />
  );
};
