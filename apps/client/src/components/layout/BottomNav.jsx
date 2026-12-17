/**
 * BottomNav — Fixed bottom navigation bar.
 *
 * Displays 4 navigation items with icons and labels.
 * Uses NavLink from react-router to highlight the active tab.
 *
 * Navigation items:
 *  - Darshan (temple_hindu)
 *  - Events (event)
 *  - Gallery (photo_library)
 *  - My Profile (person)
 */
import React from "react";
import { NavLink } from "react-router";
import { cn } from "@/utils/cn";
import MaterialIcon from "@/components/ui/MaterialIcon";

const navItems = [
  { to: "/darshan", label: "Darshan", icon: "temple_hindu" },
  { to: "/events", label: "Events", icon: "event" },
  { to: "/gallery", label: "Gallery", icon: "photo_library" },
  { to: "/profile", label: "My Profile", icon: "person" },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-surface-card/95 backdrop-blur-md border-t border-border pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-md mx-auto flex items-center justify-around px-2 py-1.5">
        {navItems.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg transition-colors duration-150 min-w-[60px]",
                isActive ? "text-primary" : "text-on-surface-muted"
              )
            }
          >
            {({ isActive }) => (
              <>
                <MaterialIcon
                  name={icon}
                  filled={isActive}
                  className="text-2xl"
                />
                <span className="text-[10px] font-label font-semibold leading-tight">
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
