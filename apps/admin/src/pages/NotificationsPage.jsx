import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { TargetAudience } from '../contracts';
import { EmptyState, LoadingState, PageHeader } from '../components/ui';
import { NotificationCard, NotificationFormModal } from '../features/notifications/components';
import { toDateTimeLocalValue } from '../utils/formatters';

function buildDefaultNotificationForm() {
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);
  nextWeek.setHours(23, 59, 59, 0);

  return {
    title: '',
    message: '',
    targetAudience: TargetAudience.ALL,
    targetMemberIds: [],
    expiryDate: toDateTimeLocalValue(nextWeek)
  };
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formModalMode, setFormModalMode] = useState(null);
  const [activeNotif, setActiveNotif] = useState(null);
  const [formData, setFormData] = useState(buildDefaultNotificationForm);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [nRes, mRes] = await Promise.all([api.getNotifications(), api.getMembers()]);
      setNotifications(nRes.data || []);
      setMembers(mRes.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCreate = () => {
    setActiveNotif(null);
    setFormData(buildDefaultNotificationForm());
    setFormError('');
    setFormModalMode('create');
  };

  const handleOpenEdit = (notif) => {
    setActiveNotif(notif);
    setFormData({
      title: notif.title,
      message: notif.message,
      targetAudience: notif.targetAudience,
      targetMemberIds: notif.targetMemberIds || [],
      expiryDate: toDateTimeLocalValue(notif.expiryDate)
    });
    setFormError('');
    setFormModalMode('edit');
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.message.trim() || !formData.expiryDate) {
      setFormError('All fields are required');
      return;
    }
    if (
      formData.targetAudience === TargetAudience.INDIVIDUAL &&
      formData.targetMemberIds.length === 0
    ) {
      setFormError('Please select at least one individual devotee');
      return;
    }

    try {
      if (formModalMode === 'edit' && activeNotif) {
        await api.updateNotification(activeNotif._id, formData);
      } else {
        await api.createNotification(formData);
      }
      setFormModalMode(null);
      loadData();
    } catch (err) {
      setFormError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this announcement? Devotees will no longer see it on their feed.')) {
      try {
        await api.deleteNotification(id);
        loadData();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Broadcast Center"
        subtitle="Publish targeted notifications (All, Paid Donors, Unpaid, or Individual Devotees) per SRS Section 8."
        actions={
          <button
            type="button"
            onClick={handleOpenCreate}
            className="bg-primary hover:bg-[#C85A17] text-white px-4 py-2 rounded-full font-label text-label-sm font-semibold shadow-sm flex items-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-base">campaign</span>
            <span>Broadcast Notification</span>
          </button>
        }
      />

      <div className="space-y-4">
        {loading ? (
          <LoadingState message="Loading announcements..." />
        ) : notifications.length === 0 ? (
          <EmptyState
            icon="campaign"
            title="No active announcements"
            description='Click "Broadcast Notification" to send an announcement.'
          />
        ) : (
          notifications.map((notif) => (
            <NotificationCard
              key={notif._id}
              notification={notif}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

      <NotificationFormModal
        isOpen={Boolean(formModalMode)}
        mode={formModalMode || 'create'}
        onClose={() => setFormModalMode(null)}
        formData={formData}
        onChange={setFormData}
        members={members}
        onSubmit={handleFormSubmit}
        error={formError}
      />
    </div>
  );
}
