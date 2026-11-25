import React, { useState, useEffect } from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { getNotifications } from "@/services/notificationsApi";

const defaultFallbackNotifications = [
  {
    id: "notif_1",
    title: "Annadhanam Fund Seva Registration",
    message:
      "Devotees wishing to sponsor daily Annadhanam (sacred feast for 500 pilgrims) may book dates directly through the temple portal.",
    dateText: "Today, 08:30 AM",
    isRead: true,
  },
  {
    id: "notif_2",
    title: "Vahana Pooja Bookings Resumed",
    message:
      "Vehicle pooja counter will operate daily from 08:30 AM to 11:30 AM outside South Gopuram entrance.",
    dateText: "14 Nov 2026, 11:00 AM",
    isRead: true,
  },
  {
    id: "notif_3",
    title: "Maha Shivaratri Preparations & Volunteer Seva",
    message:
      "Devotees wishing to offer seva during the all-night Shivaratri darshan are requested to assemble at the temple office on 16th November.",
    dateText: "12 Nov 2026, 04:15 PM",
    isRead: true,
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setIsLoading(true);
      try {
        const data = await getNotifications();
        if (mounted && Array.isArray(data) && data.length > 0) {
          setNotifications(data);
        } else if (mounted) {
          setNotifications(defaultFallbackNotifications);
        }
      } catch {
        if (mounted) setNotifications(defaultFallbackNotifications);
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, []);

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
                  {notif.dateText || (notif.createdAt ? new Date(notif.createdAt).toLocaleDateString() : "Recent")}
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
