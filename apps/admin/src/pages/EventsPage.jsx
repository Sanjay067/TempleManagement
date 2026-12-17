import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { EventStatus } from '../contracts';
import { EmptyState, LoadingState, PageHeader } from '../components/ui';
import { EventCard, EventFormModal, CancelEventModal } from '../features/events/components';
import { toDateTimeLocalValue } from '../utils/formatters';

function buildDefaultEventForm() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 7);
  tomorrow.setHours(9, 0, 0, 0);

  const expiry = new Date(tomorrow);
  expiry.setHours(22, 0, 0, 0);

  return {
    title: '',
    description: '',
    eventDateTime: toDateTimeLocalValue(tomorrow),
    expiryTime: toDateTimeLocalValue(expiry),
    imagesInput: '',
    isContributionRequired: true
  };
}

function parseImagesList(imagesInput) {
  return String(imagesInput || '')
    .split('\n')
    .map((url) => url.trim())
    .filter((url) => url.length > 0);
}

export default function EventsPage() {
  const [searchParams] = useSearchParams();
  const [events, setEvents] = useState([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  const [formModalMode, setFormModalMode] = useState(
    searchParams.get('action') === 'create' ? 'create' : null
  );
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [activeEvent, setActiveEvent] = useState(null);
  const [formData, setFormData] = useState(buildDefaultEventForm);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const res = await api.getEvents();
      setEvents(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCreate = () => {
    setActiveEvent(null);
    setFormData(buildDefaultEventForm());
    setFormError('');
    setFormModalMode('create');
  };

  const handleOpenEdit = (evt) => {
    setActiveEvent(evt);
    setFormData({
      title: evt.title,
      description: evt.description,
      eventDateTime: toDateTimeLocalValue(evt.eventDateTime),
      expiryTime: toDateTimeLocalValue(evt.expiryTime),
      imagesInput: evt.images?.join('\n') || '',
      isContributionRequired: evt.isContributionRequired
    });
    setFormError('');
    setFormModalMode('edit');
  };

  const handleOpenCancel = (evt) => {
    setActiveEvent(evt);
    setCancelModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      setFormError('Title and description are required');
      return;
    }

    const payload = {
      title: formData.title,
      description: formData.description,
      eventDateTime: formData.eventDateTime,
      expiryTime: formData.expiryTime,
      images: parseImagesList(formData.imagesInput),
      isContributionRequired: formData.isContributionRequired
    };

    try {
      if (formModalMode === 'edit' && activeEvent) {
        await api.updateEvent(activeEvent._id, payload);
      } else {
        await api.createEvent(payload);
      }
      setFormModalMode(null);
      loadEvents();
    } catch (err) {
      setFormError(err.message);
    }
  };

  const handleConfirmCancel = async () => {
    if (!activeEvent) return;
    try {
      await api.cancelEvent(activeEvent._id);
      setCancelModalOpen(false);
      loadEvents();
    } catch (err) {
      alert(err.message);
    }
  };

  const filteredEvents = events.filter((e) => statusFilter === 'ALL' || e.status === statusFilter);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Event Management Hub"
        subtitle="Create, schedule, edit, and cancel temple poojas, festivals, and cultural karyakrams."
        actions={
          <button
            type="button"
            onClick={handleOpenCreate}
            className="bg-primary hover:bg-[#C85A17] text-white px-4 py-2 rounded-full font-label text-label-sm font-semibold shadow-sm flex items-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-base">event</span>
            <span>+ Create New Event</span>
          </button>
        }
      />

      <div className="flex flex-wrap gap-1.5 p-1 bg-surface-muted rounded-xl w-fit max-w-full text-xs font-semibold">
        {['ALL', EventStatus.UPCOMING, EventStatus.PAST, EventStatus.CANCELLED].map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setStatusFilter(status)}
            className={`px-3 py-1.5 rounded-lg transition font-label ${
              statusFilter === status
                ? 'bg-secondary text-white font-bold shadow-xs'
                : 'text-on-surface-muted hover:text-secondary'
            }`}
          >
            {status} ({events.filter((e) => status === 'ALL' || e.status === status).length})
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingState message="Loading events..." />
      ) : filteredEvents.length === 0 ? (
        <EmptyState
          icon="event"
          title="No events found"
          description="Try switching filters or create a new event."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((evt) => (
            <EventCard
              key={evt._id}
              event={evt}
              onEdit={handleOpenEdit}
              onCancel={handleOpenCancel}
            />
          ))}
        </div>
      )}

      <EventFormModal
        isOpen={Boolean(formModalMode)}
        mode={formModalMode || 'create'}
        onClose={() => setFormModalMode(null)}
        formData={formData}
        onChange={setFormData}
        onSubmit={handleFormSubmit}
        error={formError}
      />

      <CancelEventModal
        isOpen={cancelModalOpen}
        event={activeEvent}
        onClose={() => setCancelModalOpen(false)}
        onConfirm={handleConfirmCancel}
      />
    </div>
  );
}
