/**
 * CSV and Excel export utilities for event collection reports.
 */

function triggerFileDownload(href, fileName, isBlob = false) {
  const link = document.createElement('a');
  link.href = href;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  if (isBlob) {
    URL.revokeObjectURL(href);
  }
}

function buildSafeFileSlug(name) {
  return String(name || 'event')
    .replace(/[^a-z0-9]/gi, '_')
    .toLowerCase();
}

export function exportReportsToCSV(reports, eventReport = null) {
  const rows = [
    ['Event Name', 'Member Name', 'Mobile Number', 'Amount (INR)', 'Payment Mode', 'Status', 'Is Offline', 'Submission Date']
  ];
  const targetReports = eventReport ? [eventReport] : reports;

  targetReports.forEach((rep) => {
    rep.records.forEach((rec) => {
      rows.push([
        `"${rep.eventName}"`,
        `"${rec.memberName}"`,
        `"${rec.mobileNumber}"`,
        rec.amount,
        rec.paymentMode,
        rec.status,
        rec.isOffline ? 'Yes' : 'No',
        `"${new Date(rec.date).toISOString()}"`
      ]);
    });
  });

  const csvContent = 'data:text/csv;charset=utf-8,' + rows.map((row) => row.join(',')).join('\n');
  const fileName = eventReport
    ? `temple_report_${buildSafeFileSlug(eventReport.eventName)}.csv`
    : `temple_all_contributions_report_${new Date().toISOString().slice(0, 10)}.csv`;

  triggerFileDownload(encodeURI(csvContent), fileName);
}

export function exportReportsToExcel(reports, eventReport = null) {
  let content = 'Event Name\tMember Name\tMobile Number\tAmount (INR)\tPayment Mode\tStatus\tIs Offline\tSubmission Date\n';
  const targetReports = eventReport ? [eventReport] : reports;

  targetReports.forEach((rep) => {
    rep.records.forEach((rec) => {
      content += `${rep.eventName}\t${rec.memberName}\t${rec.mobileNumber}\t${rec.amount}\t${rec.paymentMode}\t${rec.status}\t${rec.isOffline ? 'Yes' : 'No'}\t${new Date(rec.date).toLocaleDateString('en-IN')}\n`;
    });
  });

  const blob = new Blob([content], { type: 'application/vnd.ms-excel;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const fileName = eventReport
    ? `temple_report_${buildSafeFileSlug(eventReport.eventName)}.xls`
    : `temple_all_contributions_audit_${new Date().toISOString().slice(0, 10)}.xls`;

  triggerFileDownload(url, fileName, true);
}
