/**
 * PageWrapper — Simple page content wrapper.
 *
 * Provides consistent padding, spacing, and max-width constraint
 * for all page-level content.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - Page content
 * @param {string} [props.className] - Additional CSS classes
 */
import React from "react";
import { cn } from "@/utils/cn";

export default function PageWrapper({ children, className }) {
  return (
    <div className={cn("px-4 sm:px-6 py-4 sm:py-6 space-y-5 w-full", className)}>
      {children}
    </div>
  );
}
