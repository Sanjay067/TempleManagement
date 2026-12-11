/**
 * Button — Reusable button component matching the Stitch design system.
 *
 * Supports multiple visual variants, sizes, loading state, and optional icons.
 *
 * @param {object} props
 * @param {'primary'|'secondary'|'outline'|'ghost'|'destructive'} [props.variant='primary'] - Visual style
 * @param {'sm'|'md'|'lg'} [props.size='md'] - Button size
 * @param {boolean} [props.fullWidth=false] - Whether button takes full width
 * @param {string} [props.icon] - Material Symbol icon name
 * @param {'left'|'right'} [props.iconPosition='left'] - Icon position relative to label
 * @param {boolean} [props.loading=false] - Show loading spinner and disable
 * @param {boolean} [props.disabled=false] - Disable the button
 * @param {React.ReactNode} props.children - Button label
 * @param {string} [props.className] - Additional CSS classes
 * @param {React.Ref} ref - Forwarded ref
 */
import React from "react";
import { cn } from "@/utils/cn";
import MaterialIcon from "./MaterialIcon";

const variantMap = {
  primary: "bg-primary hover:bg-primary-hover text-white rounded-full shadow-sm",
  secondary: "bg-secondary text-white rounded-full",
  outline: "border border-border text-on-surface-muted hover:bg-surface-muted rounded-full",
  ghost: "text-on-surface-muted hover:bg-surface-muted rounded-full",
  destructive: "bg-error text-white rounded-full",
};

const sizeMap = {
  sm: "py-2 px-3 text-label-sm",
  md: "py-2.5 px-4 text-label-md",
  lg: "py-3.5 px-6 text-label-lg",
};

const iconSizeMap = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-xl",
};

function Spinner({ size }) {
  return (
    <svg
      className={cn("animate-spin", size === "sm" ? "h-3.5 w-3.5" : size === "lg" ? "h-5 w-5" : "h-4 w-4")}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

const Button = React.forwardRef(function Button(
  {
    variant = "primary",
    size = "md",
    fullWidth = false,
    icon,
    iconPosition = "left",
    loading = false,
    disabled = false,
    children,
    className,
    ...rest
  },
  ref
) {
  const isDisabled = disabled || loading;

  return (
    <button
      ref={ref}
      disabled={isDisabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-label font-semibold transition-colors duration-150 cursor-pointer",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variantMap[variant] || variantMap.primary,
        sizeMap[size] || sizeMap.md,
        fullWidth && "w-full",
        className
      )}
      {...rest}
    >
      {loading ? (
        <Spinner size={size} />
      ) : (
        icon && iconPosition === "left" && (
          <MaterialIcon name={icon} className={iconSizeMap[size]} />
        )
      )}
      {children}
      {!loading && icon && iconPosition === "right" && (
        <MaterialIcon name={icon} className={iconSizeMap[size]} />
      )}
    </button>
  );
});

Button.displayName = "Button";

export default Button;
