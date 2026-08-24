import { STATUS_STYLES, PRIORITY_STYLES } from '../../utils/complaintUtils.js'

export function StatusBadge({ status }) {
  const s = STATUS_STYLES[status] || STATUS_STYLES.Pending
  return (
    <span className={`badge ${s.badge}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {status}
    </span>
  )
}

export function PriorityBadge({ priority }) {
  const cls = PRIORITY_STYLES[priority] || PRIORITY_STYLES.Medium
  return <span className={`badge ${cls}`}>{priority}</span>
}

export function Pill({ children, className = '' }) {
  return <span className={`badge bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300 ${className}`}>{children}</span>
}
