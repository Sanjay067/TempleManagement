import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import PageWrapper from "@/components/layout/PageWrapper";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { getNotifications } from "@/services/notificationsApi";
import { useAuthStore } from "@/store/authStore";

export default function NotificationsPage() {
  const { isAuthenticated, token } = useAuthStore();
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!isAuthenticated || !token) return;

    let mounted = true;
    async function load() {
      setIsLoading(true);
      setErrorMessage("");
      try {
        const data = await getNotifications();
        if (mounted && Array.isArray(data)) {
          setNotifications(data);
        }
      } catch (err) {
        if (mounted) {
          setErrorMessage(
            err.response?.data?.error?.message ||
              "Unable to fetch announcements right now."
          );
        }
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, [isAuthenticated, token]);

  if (!isAuthenticated || !token) {
    return (
      <PageWrapper>
        <div className="bg-surface-card rounded-2xl border border-border p-6 shadow-sm text-center space-y-4 max-w-md mx-auto">
          <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto border border-primary/20">
            <MaterialIcon name="notifications_active" className="text-3xl" />
          </div>
          <div className="space-y-1">
            <h2 className="font-headline text-lg font-bold text-secondary">
              Member Announcements
            </h2>
            <p className="text-xs text-on-surface-muted leading-relaxed max-w-xs mx-auto">
              Sign in to receive personalized seva updates, donor notices, and temple broadcasts.
            </p>
          </div>
          <div className="pt-2 space-y-2 max-w-xs mx-auto">
            <Link
              to="/login"
              className="w-full bg-primary hover:bg-[#C85A17] text-white py-2.5 px-4 rounded-full font-label text-xs font-bold block shadow-sm transition-colors text-center"
            >
              Sign In to View Announcements
            </Link>
            <Link
              to="/register"
              className="w-full bg-surface-muted hover:bg-surface-muted/80 text-secondary border border-border py-2.5 px-4 rounded-full font-label text-xs font-semibold block transition-colors text-center"
            >
              Register Devotee Account
            </Link>
          </div>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div>
        <h2 className="font-headline text-headline-sm-mobile text-secondary flex items-center gap-1.5">
          <MaterialIcon name="notifications" className="text-primary text-xl" />
          <span>Temple Announcements</span>
        </h2>
        <p className="text-xs text-on-surface-muted">
          All broadcast notifications are automatically delivered here and to your registered email.
        </p>
      </div>

      {errorMessage && (
        <div className="p-3 bg-error/10 border border-error/20 rounded-xl text-xs text-error">
          {errorMessage}
        </div>
      )}

      <div className="space-y-3">
        {isLoading ? (
          <div className="py-12 text-center text-on-surface-muted space-y-2">
            <MaterialIcon name="progress_activity" className="animate-spin text-2xl text-primary mx-auto" />
            <p className="text-xs">Loading announcements...</p>
          </div>
        ) : notifications.length === 0 ? (
          <div className="py-12 text-center text-on-surface-muted space-y-1">
            <MaterialIcon name="notifications_off" className="text-3xl text-on-surface-muted/50 mx-auto" />
            <p className="text-xs font-bold text-secondary">No new announcements</p>
            <p className="text-[11px]">All temple broadcasts will appear here.</p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              className="bg-surface-card rounded-xl border border-border p-4 shadow-sm space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-label text-sm font-bold text-secondary">
                  {notif.title}
                </h3>
                <span className="text-[10px] font-mono text-on-surface-muted shrink-0">
                  {notif.createdAt ? new Date(notif.createdAt).toLocaleDateString("en-IN") : "Recent"}
                </span>
              </div>
              <p className="text-xs text-on-surface-muted leading-relaxed">
                {notif.message}
              </p>
            </div>
          ))
        )}
      </div>
    </PageWrapper>
  );
}
