import React from "react";
import { PRIMARY_LAYOUT_PROFILE } from "../../brand";
import type { BaseTypographyProps } from "../../types";
import { TypographyBase } from "./TypographyBase";

export interface SupportingTextProps extends BaseTypographyProps {
  /** Selects Alexandria supporting preset: 500 (`medium`) or 400 (`regular`) */
  readonly variant?: "medium" | "regular";
}

/**
 * Supporting lead-in, eyebrow, or secondary context text (`TYPOGRAPHY_ROLES.supporting` — Alexandria 500/400).
 */
export const SupportingText: React.FC<SupportingTextProps> = ({
  variant = "medium",
  color = "secondary",
  maxWidth = PRIMARY_LAYOUT_PROFILE.contentWidth,
  ...props
}) => {
  return (
    <TypographyBase
      role={variant === "regular" ? "supportingRegular" : "supporting"}
      defaultAs="p"
      defaultFontSize={26}
      color={color}
      maxWidth={maxWidth}
      {...props}
    />
  );
};
