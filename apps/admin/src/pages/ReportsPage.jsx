import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { EmptyState, LoadingState, PageHeader } from '../components/ui';
import { ReportsSummaryGrid, EventReportAccordion } from '../features/reports/components';
import { exportReportsToCSV, exportReportsToExcel } from '../utils/exportReports';

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedEventId, setExpandedEventId] = useState(null);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      setLoading(true);
      const res = await api.getCollectionReports();
      const data = res.data || [];
      setReports(data);
      if (data.length > 0) {
        setExpandedEventId(data[0].eventId);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalAllCollections = reports.reduce((sum, r) => sum + (r.totalAmountCollected || 0), 0);
  const totalContributorsCount = reports.reduce((sum, r) => sum + (r.numberOfContributors || 0), 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Financial & Collection Reports"
        subtitle="Event-wise offering summaries, devotee donor audits, and Excel/CSV export per SRS Section 9.4."
        actions={
          <>
            <button
              type="button"
              onClick={() => exportReportsToCSV(reports, null)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-surface-card hover:bg-surface-muted text-secondary font-label text-xs font-semibold shadow-xs transition"
            >
              <span className="material-symbols-outlined text-sm">download</span>
              <span>Export CSV</span>
            </button>

            <button
              type="button"
              onClick={() => exportReportsToExcel(reports, null)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-[#C85A17] text-white font-label text-xs font-semibold shadow-sm transition"
            >
              <span className="material-symbols-outlined text-sm">table_view</span>
              <span>Export Excel (.xls)</span>
            </button>
          </>
        }
      />

      <ReportsSummaryGrid
        totalCollections={totalAllCollections}
        totalContributors={totalContributorsCount}
        totalEvents={reports.length}
      />

      <div className="space-y-4">
        {loading ? (
          <LoadingState message="Generating collection reports..." />
        ) : reports.length === 0 ? (
          <EmptyState icon="analytics" title="No event collection records found." />
        ) : (
          reports.map((report) => (
            <EventReportAccordion
              key={report.eventId}
              report={report}
              isExpanded={expandedEventId === report.eventId}
              onToggle={() =>
                setExpandedEventId(expandedEventId === report.eventId ? null : report.eventId)
              }
              onExportCSV={(rep) => exportReportsToCSV(reports, rep)}
              onExportExcel={(rep) => exportReportsToExcel(reports, rep)}
            />
          ))
        )}
      </div>
    </div>
  );
}
