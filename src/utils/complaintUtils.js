export const STATUSES = ['Pending', 'Under Review', 'Assigned', 'In Progress', 'Resolved', 'Rejected', 'Escalated']

export const PRIORITIES = ['Low', 'Medium', 'High', 'Critical']

export const STATUS_FLOW = ['Pending', 'Under Review', 'Assigned', 'In Progress', 'Resolved']

export function nextComplaintId(existingComplaints, prefix = 'GRV', year = new Date().getFullYear()) {
  const nums = existingComplaints
    .map((c) => c.complaintId)
    .filter((id) => id && id.startsWith(`${prefix}-${year}-`))
    .map((id) => parseInt(id.split('-')[2], 10))
    .filter((n) => !Number.isNaN(n))
  const next = (nums.length ? Math.max(...nums) : 0) + 1
  return `${prefix}-${year}-${String(next).padStart(4, '0')}`
}

export const STATUS_STYLES = {
  Pending: { badge: 'bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-200', dot: 'bg-ink-400' },
  'Under Review': { badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300', dot: 'bg-amber-500' },
  Assigned: { badge: 'bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300', dot: 'bg-brand-500' },
  'In Progress': { badge: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300', dot: 'bg-sky-500' },
  Resolved: { badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300', dot: 'bg-emerald-500' },
  Rejected: { badge: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300', dot: 'bg-rose-500' },
  Escalated: { badge: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300', dot: 'bg-red-600' },
}

export const PRIORITY_STYLES = {
  Low: 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300',
  Medium: 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300',
  High: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  Critical: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
}

export function isOverdue(complaint, escalationDays = 7) {
  if (['Resolved', 'Rejected'].includes(complaint.status)) return false
  const days = Math.floor((Date.now() - new Date(complaint.submittedAt).getTime()) / 86400000)
  return days > escalationDays
}

export function daysPending(complaint) {
  return Math.floor((Date.now() - new Date(complaint.submittedAt).getTime()) / 86400000)
}

export function addTimelineEntry(complaint, { status, actor, action, note }) {
  const entry = {
    status,
    actor,
    action,
    note: note || '',
    at: new Date().toISOString(),
  }
  return {
    ...complaint,
    timeline: [...(complaint.timeline || []), entry],
    updatedAt: entry.at,
  }
}
