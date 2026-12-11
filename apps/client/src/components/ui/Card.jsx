/**
 * Card — Container card component with multiple visual variants.
 *
 * @param {object} props
 * @param {'elevated'|'flat'|'outlined'|'accent'} [props.variant='elevated'] - Visual style
 * @param {React.ReactNode} props.children - Card content
 * @param {string} [props.className] - Additional CSS classes
 * @param {function} [props.onClick] - Click handler (adds pointer cursor and hover state)
 */
import React from "react";
import { cn } from "@/utils/cn";

const variantMap = {
  elevated:
    "bg-surface-card rounded-2xl border border-border shadow-[0_4px_24px_rgba(139,30,30,0.08)]",
  flat: "bg-surface-card rounded-xl border border-border",
  outlined: "bg-transparent rounded-xl border border-border",
  accent:
    "bg-surface-card rounded-2xl border-2 border-accent/60 shadow-[0_6px_30px_rgba(229,169,60,0.15)]",
};

export default function Card({ variant = "elevated", children, className, onClick }) {
  const Tag = onClick ? "button" : "div";

  return (
    <Tag
      className={cn(
        "text-left",
        variantMap[variant] || variantMap.elevated,
        onClick && "cursor-pointer hover:shadow-md transition-shadow duration-150",
        className
      )}
      onClick={onClick}
      type={onClick ? "button" : undefined}
    >
      {children}
    </Tag>
  );
}
