/**
 * MaterialIcon — Wrapper for Google Material Symbols Outlined.
 *
 * @param {object} props
 * @param {string} props.name - Material Symbol icon name (e.g. "temple_hindu", "event")
 * @param {boolean} [props.filled=false] - Whether to render the filled variant
 * @param {string} [props.className] - Additional CSS classes
 * @param {'sm'|'md'|'lg'|'xl'} [props.size] - Predefined size mapping
 * @param {React.Ref} ref - Forwarded ref
 */
import React from "react";
import { cn } from "@/utils/cn";

const sizeMap = {
  sm: "text-sm",
  md: "text-lg",
  lg: "text-2xl",
  xl: "text-3xl",
};

const MaterialIcon = React.forwardRef(function MaterialIcon(
  { name, filled = false, className, size, ...rest },
  ref
) {
  return (
    <span
      ref={ref}
      className={cn("material-symbols-outlined", size && sizeMap[size], className)}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
      aria-hidden="true"
      {...rest}
    >
      {name}
    </span>
  );
});

MaterialIcon.displayName = "MaterialIcon";

export default MaterialIcon;
