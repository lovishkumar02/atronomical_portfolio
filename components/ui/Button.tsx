import type { ComponentPropsWithoutRef } from "react";
import type { DomainSlug } from "@/lib/types";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  accent?: DomainSlug;
  variant?: "primary" | "secondary";
};

export function Button({
  accent,
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      data-domain={accent}
      data-variant={variant}
      className={`mission-button ${className}`}
    />
  );
}

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> &
  Pick<ButtonProps, "accent" | "variant"> & { href: string };

export function ButtonLink({
  accent,
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      {...props}
      data-domain={accent}
      data-variant={variant}
      className={`mission-button ${className}`}
    />
  );
}
