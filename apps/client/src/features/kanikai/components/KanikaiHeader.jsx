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
    <header className="sticky top-0 z-30 bg-secondary text-white shadow-md border-b border-accent/20">
      <div className="max-w-md md:max-w-lg mx-auto px-4 py-3.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => navigate(backPath)}
            className="p-1 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer shrink-0"
            aria-label="Back to Darshan Feed"
          >
            <MaterialIcon name="arrow_back" className="text-2xl" />
          </button>
          <div className="min-w-0">
            <h1 className="font-headline text-headline-sm-mobile text-white leading-tight truncate">
              {title}
            </h1>
            <p className="text-xs text-white/80 font-label truncate">{subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-accent/20 border border-accent/40 px-2.5 py-1 rounded-full text-accent text-[11px] sm:text-xs font-label shrink-0">
          <MaterialIcon name="lock" className="text-sm" />
          <span>Trust Verified</span>
        </div>
      </div>
    </header>
  );
}
