import React from 'react';
import { Modal } from '../../../components/ui';
import { formatDateTimeIN } from '../../../utils/formatters';

export default function FraudHistoryModal({
  isOpen,
  onClose,
  member,
  fraudHistory = [],
  onToggleRedBorder
}) {
  if (!member) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Fraud Audit Log — ${member.name}`}
      subtitle="Confidential Admin Records (SRS Section 7)"
      icon="shield"
      iconTone="text-error"
    >
      <div className="mb-4 p-3.5 bg-surface-muted rounded-xl border border-border flex items-center justify-between">
        <div>
          <span className="text-xs text-on-surface-muted font-label">Confirmed Fake Attempts:</span>
          <div className="font-headline text-lg font-bold font-mono text-error">
            {member.fakePaymentCount || 0} strike(s)
          </div>
        </div>
        <div>
          <span className="text-xs text-on-surface-muted font-label">Public Status:</span>
          <div>
            <span
              className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${
                member.hasRedBorder ? 'bg-fraud text-white' : 'bg-success/10 text-success'
              }`}
            >
              {member.hasRedBorder ? 'RED BORDER ACTIVE' : 'CLEARED'}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-xs font-bold font-headline text-secondary uppercase tracking-wider">
          Permanent Audit Trail
        </h4>

        {fraudHistory.length === 0 ? (
          <div className="p-6 text-center text-xs text-on-surface-muted bg-surface rounded-xl border border-border">
            No fraudulent attempts recorded for this devotee.
          </div>
        ) : (
          fraudHistory.map((item, idx) => (
            <div
              key={item._id || idx}
              className="p-3 rounded-xl border border-error/20 bg-error/5 text-xs space-y-1"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-error">Strike #{idx + 1}</span>
                <span className="text-on-surface-muted font-mono">
                  {formatDateTimeIN(item.createdAt)}
                </span>
              </div>
              <p className="text-on-surface text-xs leading-relaxed">
                <strong>Reason:</strong> {item.reason}
              </p>
            </div>
          ))
        )}
      </div>

      <div className="mt-6 pt-3 border-t border-border flex items-center justify-between">
        <span className="text-[11px] text-on-surface-muted font-label">
          SRS 7: Red border can be manually cleared.
        </span>

        <button
          type="button"
          onClick={() => onToggleRedBorder(member)}
          className={`px-4 py-2 rounded-full text-xs font-bold transition shadow-sm ${
            member.hasRedBorder
              ? 'bg-secondary hover:bg-secondary/90 text-white'
              : 'bg-error text-white'
          }`}
        >
          {member.hasRedBorder ? 'Clear Red Border' : 'Apply Red Border'}
        </button>
      </div>
    </Modal>
  );
}
