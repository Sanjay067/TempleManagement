/**
 * Badge — Status badge pill component.
 *
 * Used throughout the app to display status indicators such as
 * payment status, booking status, or feature labels.
 *
 * @param {object} props
 * @param {'paid'|'success'|'pending'|'warning'|'rejected'|'error'|'cancelled'|'fraud'|'info'|'neutral'|'kanikai'} [props.variant='neutral'] - Visual style variant
 * @param {React.ReactNode} props.children - Badge label text
 * @param {string} [props.className] - Additional CSS classes
 * @param {string} [props.icon] - Material Symbol icon name to show before label
 */
import React from "react";
import { cn } from "@/utils/cn";
import MaterialIcon from "./MaterialIcon";

const variantMap = {
  paid: "bg-success/10 text-success border border-success/20",
  success: "bg-success/10 text-success border border-success/20",
  pending: "bg-warning/10 text-warning border border-warning/20",
  warning: "bg-warning/10 text-warning border border-warning/20",
  rejected: "bg-error/10 text-error border border-error/20",
  error: "bg-error/10 text-error border border-error/20",
  cancelled: "bg-error/10 text-error border border-error/20",
  fraud: "bg-fraud text-white",
  info: "bg-primary/10 text-primary border border-primary/20",
  neutral: "bg-surface-muted text-on-surface-muted border border-border",
  kanikai: "bg-success text-white",
};

export default function Badge({ variant = "neutral", children, className, icon }) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-0.5 text-[11px] font-label font-semibold inline-flex items-center gap-1",
        variantMap[variant] || variantMap.neutral,
        className
      )}
    >
      {icon && <MaterialIcon name={icon} className="text-[13px]" />}
      {children}
    </span>
  );
}
