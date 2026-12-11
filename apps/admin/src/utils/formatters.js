/**
 * Shared formatting helpers for the Admin Dashboard.
 */

export function formatCurrencyINR(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

export function formatDateIN(value, options = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!value) return 'N/A';
  return new Date(value).toLocaleDateString('en-IN', options);
}

export function formatDateTimeIN(value, options = { dateStyle: 'medium', timeStyle: 'short' }) {
  if (!value) return 'N/A';
  return new Date(value).toLocaleString('en-IN', options);
}

export function getInitials(name, fallback = 'DV') {
  if (!name || typeof name !== 'string') return fallback;
  const chars = name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return chars || fallback;
}

export function toDateTimeLocalValue(dateInput) {
  if (!dateInput) return '';
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 16);
}
