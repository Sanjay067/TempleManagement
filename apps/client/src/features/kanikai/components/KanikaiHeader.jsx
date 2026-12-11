import React from "react";
import { useNavigate } from "react-router";
import MaterialIcon from "@/components/ui/MaterialIcon";

/**
 * KanikaiHeader — Contextual header with back navigation and trust verification badge.
 *
 * @param {object} props
 * @param {string} [props.title="Kanikai"]
 * @param {string} [props.subtitle="Direct Temple UPI Offering"]
 * @param {string} [props.backPath="/"]
 */
export default function KanikaiHeader({
  title = "Kanikai",
  subtitle = "Direct Temple UPI Offering",
  backPath = "/",
}) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 bg-secondary text-white px-4 py-3.5 shadow-md flex items-center justify-between border-b border-accent/20">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => navigate(backPath)}
          className="p-1 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
          aria-label="Back to Darshan Feed"
        >
          <MaterialIcon name="arrow_back" className="text-2xl" />
        </button>
        <div>
          <h1 className="font-headline text-headline-sm-mobile text-white leading-tight">
            {title}
          </h1>
          <p className="text-xs text-white/80 font-label">{subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 bg-accent/20 border border-accent/40 px-2.5 py-1 rounded-full text-accent text-xs font-label">
        <MaterialIcon name="lock" className="text-sm" />
        <span>Trust Verified</span>
      </div>
    </header>
  );
}
