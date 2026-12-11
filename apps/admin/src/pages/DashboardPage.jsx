import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { EventStatus, PaymentStatus } from '../contracts';
import {
  DashboardKpiGrid,
  QuickVerificationTable,
  DarshanOverviewCard,
  CancellationNoticeCard
} from '../features/dashboard/components';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [pendingContributions, setPendingContributions] = useState([]);
  const [darshanSettings, setDarshanSettings] = useState(null);
  const [cancelledEvents, setCancelledEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, contributionsRes, darshanRes, eventsRes] = await Promise.allSettled([
        api.getDashboardStats(),
        api.getContributions({ status: PaymentStatus.PENDING }),
        api.getDarshanSettings(),
        api.getEvents()
      ]);

      if (statsRes.status === 'fulfilled') setStats(statsRes.value.data);
      if (contributionsRes.status === 'fulfilled') {
        setPendingContributions((contributionsRes.value.data || []).slice(0, 5));
      }
      if (darshanRes.status === 'fulfilled') setDarshanSettings(darshanRes.value.data);
      if (eventsRes.status === 'fulfilled') {
        setCancelledEvents(
          (eventsRes.value.data || []).filter((evt) => evt.status === EventStatus.CANCELLED)
        );
      }
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DashboardKpiGrid stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <QuickVerificationTable
          contributions={pendingContributions}
          totalPendingCount={stats.pendingVerificationsCount}
        />

        <div className="space-y-6">
          <DarshanOverviewCard darshanSettings={darshanSettings} />
          <CancellationNoticeCard cancelledEvents={cancelledEvents} />
        </div>
      </div>
    </div>
  );
}
