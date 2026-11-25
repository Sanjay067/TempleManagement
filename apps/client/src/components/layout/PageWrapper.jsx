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
    <main className={cn("px-4 py-4 space-y-5 max-w-md mx-auto", className)}>
      {children}
    </main>
  );
}
