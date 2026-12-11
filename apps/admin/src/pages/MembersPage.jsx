import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { EmptyState, LoadingState, PageHeader } from '../components/ui';
import { MembersTable, FraudHistoryModal } from '../features/members/components';

export default function MembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedMember, setSelectedMember] = useState(null);
  const [fraudHistory, setFraudHistory] = useState([]);
  const [fraudModalOpen, setFraudModalOpen] = useState(false);

  useEffect(() => {
    loadMembers();
  }, []);

  const loadMembers = async () => {
    try {
      setLoading(true);
      const res = await api.getMembers();
      setMembers(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenFraudHistory = async (member) => {
    try {
      setSelectedMember(member);
      const res = await api.getMemberFraudHistory(member._id);
      setFraudHistory(res.data.history || []);
      setFraudModalOpen(true);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleToggleRedBorder = async (member) => {
    const newStatus = !member.hasRedBorder;
    const confirmMessage = newStatus
      ? `Apply Red Border flag to ${member.name}? It will be visible across the entire platform.`
      : `Manually clear the Red Border status for ${member.name}? (Historical fraud logs will remain permanently saved per SRS 7).`;

    if (window.confirm(confirmMessage)) {
      try {
        await api.updateRedBorder(member._id, newStatus);
        loadMembers();
        if (selectedMember && selectedMember._id === member._id) {
          setSelectedMember({ ...selectedMember, hasRedBorder: newStatus });
        }
      } catch (err) {
        alert(err.message);
      }
    }
  };

  const redBorderCount = members.filter((m) => m.hasRedBorder).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Member Directory & Fraud Oversight"
        subtitle="Audit devotee profiles, enforce SRS Section 7 fraud threshold rules, and manage public red-border statuses."
        actions={
          redBorderCount > 0 && (
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-error/10 text-error border border-error/30 text-xs font-bold font-mono">
              <span className="material-symbols-outlined text-base">shield</span>
              <span>{redBorderCount} Devotee(s) with Active Red Border</span>
            </div>
          )
        }
      />

      <div className="p-4 rounded-2xl bg-surface-card border border-border text-xs text-on-surface shadow-xs space-y-1">
        <div className="flex items-center gap-2 text-secondary font-bold font-headline">
          <span className="material-symbols-outlined text-accent text-lg">info</span>
          <span>SRS Section 7 &amp; Section 9.5 Specifications</span>
        </div>
        <p className="text-[11px] text-on-surface-muted leading-relaxed">
          When a member exceeds five (5) confirmed fake payment attempts, their profile receives an automatic public <strong>Red Border</strong>. Detailed fraud audit notes are visible only to admins. Admin may manually clear the red-border status while preserving historical logs. Advanced search and temporary deactivation are excluded in V1.
        </p>
      </div>

      <div className="bg-surface-card rounded-2xl border border-border shadow-sm overflow-hidden">
        {loading ? (
          <LoadingState message="Loading member records..." />
        ) : members.length === 0 ? (
          <EmptyState
            icon="group"
            title="No members registered yet"
            description="Registered devotees will appear here."
          />
        ) : (
          <MembersTable
            members={members}
            onOpenFraudHistory={handleOpenFraudHistory}
            onToggleRedBorder={handleToggleRedBorder}
          />
        )}
      </div>

      <FraudHistoryModal
        isOpen={fraudModalOpen}
        onClose={() => setFraudModalOpen(false)}
        member={selectedMember}
        fraudHistory={fraudHistory}
        onToggleRedBorder={handleToggleRedBorder}
      />
    </div>
  );
}
