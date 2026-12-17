/**
 * Header — Sticky top header for the Temple Management app.
 *
 * Displays temple branding, open/closed status, notification bell,
 * and profile avatar or sign-in link based on auth status.
 */
import React from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { cn } from "@/utils/cn";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { templeLogo, defaultAvatar } from "@/assets";
import { useAuthStore } from "@/store/authStore";

const desktopNavItems = [
  { to: "/darshan", label: "Darshan", icon: "temple_hindu" },
  { to: "/events", label: "Events", icon: "event" },
  { to: "/gallery", label: "Gallery", icon: "photo_library" },
  { to: "/profile", label: "My Profile", icon: "person" },
];

export default function Header({
  templeName = "Sree Bathira Kaali Amman Kovil",
  isOpen = true,
  statusText = "Sanctorum",
  unreadCount = 0,
  memberAvatar,
  onNotificationClick,
  onProfileClick,
}) {
  const { isAuthenticated, member } = useAuthStore();
  const navigate = useNavigate();

  const handleNotificationClick = onNotificationClick || (() => navigate("/notifications"));
  const handleProfileClick = onProfileClick || (() => navigate(isAuthenticated ? "/profile" : "/login"));

  const avatarSrc = memberAvatar || member?.profilePhotoUrl || defaultAvatar;

  return (
    <header className="sticky top-0 z-40 bg-secondary shadow-md border-b border-accent/20">
      <div className="max-w-md md:max-w-3xl lg:max-w-5xl mx-auto flex items-center justify-between gap-3 px-4 sm:px-6 py-3">
        {/* Left: Temple icon + name + status */}
        <Link to="/" className="flex items-center gap-3 min-w-0">
          {/* Temple logo / emblem in gold circle */}
          <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0 overflow-hidden">
            {templeLogo ? (
              <img
                src={templeLogo}
                alt={templeName}
                className="w-full h-full object-cover"
              />
            ) : (
              <MaterialIcon
                name="temple_hindu"
                className="text-accent text-xl"
                filled
              />
            )}
          </div>

          {/* Temple name and status */}
          <div className="min-w-0">
            <h1 className="font-headline text-sm font-bold text-white truncate leading-tight">
              {templeName}
            </h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              {/* Status dot */}
              <span
                className={cn(
                  "w-1.5 h-1.5 rounded-full shrink-0 animate-pulse",
                  isOpen ? "bg-emerald-400" : "bg-red-400"
                )}
              />
              <span className="text-[11px] text-white/80 font-label truncate">
                {isOpen ? "Open Today" : "Closed"} • {statusText}
              </span>
            </div>
          </div>
        </Link>

        {/* Center: Desktop/Tablet Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {desktopNavItems.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-label font-semibold transition-colors whitespace-nowrap",
                  isActive
                    ? "bg-white/15 text-accent"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                )
              }
            >
              <MaterialIcon name={icon} className="text-base" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Right: Notification bell + Profile avatar or Sign In */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Notification bell */}
          <button
            type="button"
            onClick={handleNotificationClick}
            className="relative p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}
          >
            <MaterialIcon name="notifications" className="text-white text-xl" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent ring-2 ring-secondary" />
            )}
          </button>

          {/* Profile / Auth Action */}
          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleProfileClick}
              className="w-8 h-8 rounded-full overflow-hidden border-2 border-white/30 hover:border-white/60 transition-colors cursor-pointer"
              aria-label="My Profile"
            >
              <img
                src={avatarSrc}
                alt={member?.name || "Profile"}
                className="w-full h-full object-cover"
              />
            </button>
          ) : (
            <Link
              to="/login"
              className="bg-accent/20 hover:bg-accent/30 text-white border border-accent/40 px-3 py-1 rounded-full text-xs font-label font-semibold flex items-center gap-1 transition-all"
            >
              <MaterialIcon name="login" className="text-sm" />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
