import React from "react";
import { PRIMARY_LAYOUT_PROFILE } from "../../brand";
import type { BaseTypographyProps } from "../../types";
import { TypographyBase } from "./TypographyBase";

export interface BodyTextProps extends BaseTypographyProps {
  /** Selects IBM Plex Sans Arabic weight preset: 500 (`default`), 600 (`emphasis`), or 400 (`regular`) */
  readonly variant?: "default" | "emphasis" | "regular";
}

/**
 * Explanatory body text and structured information (`TYPOGRAPHY_ROLES.body` — IBM Plex Sans Arabic).
 */
export const BodyText: React.FC<BodyTextProps> = ({
  variant = "default",
  maxWidth = PRIMARY_LAYOUT_PROFILE.contentWidth,
  ...props
}) => {
  const role =
    variant === "emphasis"
      ? "bodyEmphasis"
      : variant === "regular"
        ? "bodyRegular"
        : "body";

  return (
    <TypographyBase
      role={role}
      defaultAs="p"
      defaultFontSize={32}
      maxWidth={maxWidth}
      {...props}
    />
  );
};
