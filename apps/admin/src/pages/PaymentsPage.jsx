import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { PaymentStatus, PaymentMode } from '../contracts';
import { EmptyState, LoadingState, PageHeader } from '../components/ui';
import {
  PaymentsFilterBar,
  ContributionsTable,
  ProofLightboxModal,
  RejectContributionModal,
  FlagFraudModal,
  OfflineOfferingModal
} from '../features/payments/components';

const DEFAULT_OFFLINE_FORM = {
  memberId: '',
  eventId: '',
  amount: '',
  paymentMode: PaymentMode.CASH,
  status: PaymentStatus.PAID
};

export default function PaymentsPage() {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'OFFLINE' ? 'OFFLINE' : PaymentStatus.PENDING;

  const [contributions, setContributions] = useState([]);
  const [members, setMembers] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [statusFilter, setStatusFilter] = useState(initialTab);
  const [selectedEventId, setSelectedEventId] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const [screenshotModalUrl, setScreenshotModalUrl] = useState(null);
  const [rejectModalItem, setRejectModalItem] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [fraudModalItem, setFraudModalItem] = useState(null);
  const [fraudReason, setFraudReason] = useState('');
  const [offlineModalOpen, setOfflineModalOpen] = useState(initialTab === 'OFFLINE');
  const [offlineForm, setOfflineForm] = useState(DEFAULT_OFFLINE_FORM);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (searchParams.get('tab') === 'OFFLINE') {
      setStatusFilter('OFFLINE');
    }
  }, [searchParams]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [cRes, mRes, eRes] = await Promise.all([
        api.getContributions(),
        api.getMembers(),
        api.getEvents()
      ]);
      setContributions(cRes.data || []);
      setMembers(mRes.data || []);
      setEvents(eRes.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (contribution) => {
    try {
      await api.verifyContribution(contribution._id, 'APPROVE');
      loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleRejectSubmit = async (e) => {
    e.preventDefault();
    if (!rejectReason.trim()) {
      setActionError('Rejection reason is mandatory.');
      return;
    }
    try {
      await api.verifyContribution(rejectModalItem._id, 'REJECT', rejectReason);
      setRejectModalItem(null);
      setRejectReason('');
      setActionError('');
      loadData();
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleFraudSubmit = async (e) => {
    e.preventDefault();
    if (!fraudReason.trim()) {
      setActionError('Reason is required to log confirmed fraudulent attempt.');
      return;
    }
    try {
      const res = await api.flagFraud(fraudModalItem._id, fraudReason);
      setFraudModalItem(null);
      setFraudReason('');
      setActionError('');
      loadData();

      if (res.data.member.hasRedBorder) {
        alert(
          `STRIKE THRESHOLD EXCEEDED (> 5 strikes)!\n\nDevotee ${res.data.member.name} has now received a RED BORDER visible publicly across the entire platform per SRS Section 7.`
        );
      } else {
        alert(
          `Fraud strike recorded for ${res.data.member.name}. Current strikes: ${res.data.member.fakePaymentCount}/5.`
        );
      }
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleOfflineSubmit = async (e) => {
    e.preventDefault();
    if (!offlineForm.memberId || !offlineForm.eventId || !offlineForm.amount) {
      setActionError('All fields are required');
      return;
    }
    try {
      await api.recordOfflineContribution(offlineForm);
      setOfflineModalOpen(false);
      setOfflineForm(DEFAULT_OFFLINE_FORM);
      setActionError('');
      loadData();
    } catch (err) {
      setActionError(err.message);
    }
  };

  const filteredContributions = contributions.filter((c) => {
    if (statusFilter === 'OFFLINE' && !c.isOffline) return false;
    if (statusFilter !== 'ALL' && statusFilter !== 'OFFLINE' && c.status !== statusFilter) return false;
    if (selectedEventId !== 'ALL' && String(c.eventId) !== String(selectedEventId)) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const mName = c.member?.name?.toLowerCase() || '';
      const mMobile = c.member?.mobileNumber || '';
      const eTitle = c.event?.title?.toLowerCase() || '';
      if (!mName.includes(q) && !mMobile.includes(q) && !eTitle.includes(q)) return false;
    }
    return true;
  });

  const pendingCount = contributions.filter((c) => c.status === PaymentStatus.PENDING).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payment Verification Hub"
        subtitle="Audit devotee UPI screenshots, approve donations, and record offline offerings"
        actions={
          <button
            type="button"
            onClick={() => {
              setActionError('');
              setOfflineModalOpen(true);
            }}
            className="bg-primary hover:bg-[#C85A17] text-white px-4 py-2 rounded-full font-label text-label-sm font-semibold shadow-sm flex items-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-base">add</span>
            <span>Record Offline Offering</span>
          </button>
        }
      />

      <PaymentsFilterBar
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        pendingCount={pendingCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedEventId={selectedEventId}
        onEventChange={setSelectedEventId}
        events={events}
      />

      <div className="bg-surface-card rounded-2xl border border-border shadow-sm overflow-hidden">
        {loading ? (
          <LoadingState message="Loading contribution records..." />
        ) : filteredContributions.length === 0 ? (
          <EmptyState
            icon="payments"
            title="No offerings found"
            description="Switch status tabs or clear search filters to view more."
          />
        ) : (
          <ContributionsTable
            contributions={filteredContributions}
            onPreviewProof={setScreenshotModalUrl}
            onApprove={handleApprove}
            onOpenReject={(c) => {
              setRejectModalItem(c);
              setRejectReason('');
              setActionError('');
            }}
            onOpenFlagFraud={(c) => {
              setFraudModalItem(c);
              setFraudReason('');
              setActionError('');
            }}
          />
        )}
      </div>

      <ProofLightboxModal
        imageUrl={screenshotModalUrl}
        onClose={() => setScreenshotModalUrl(null)}
      />

      <RejectContributionModal
        contribution={rejectModalItem}
        reason={rejectReason}
        onReasonChange={setRejectReason}
        onClose={() => setRejectModalItem(null)}
        onSubmit={handleRejectSubmit}
        error={actionError}
      />

      <FlagFraudModal
        contribution={fraudModalItem}
        reason={fraudReason}
        onReasonChange={setFraudReason}
        onClose={() => setFraudModalItem(null)}
        onSubmit={handleFraudSubmit}
        error={actionError}
      />

      <OfflineOfferingModal
        isOpen={offlineModalOpen}
        onClose={() => setOfflineModalOpen(false)}
        formData={offlineForm}
        onChange={setOfflineForm}
        members={members}
        events={events}
        onSubmit={handleOfflineSubmit}
        error={actionError}
      />
    </div>
  );
}
