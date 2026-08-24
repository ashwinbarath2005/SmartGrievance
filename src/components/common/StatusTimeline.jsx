import { Check } from 'lucide-react'
import { formatDateTime } from '../../utils/dateUtils.js'
import { STATUS_STYLES } from '../../utils/complaintUtils.js'

export default function StatusTimeline({ timeline = [] }) {
  return (
    <ol className="relative ml-3 space-y-6 border-l-2 border-ink-100 dark:border-ink-800 pl-6">
      {timeline.map((entry, idx) => {
        const style = STATUS_STYLES[entry.status] || STATUS_STYLES.Pending
        const isLast = idx === timeline.length - 1
        return (
          <li key={idx} className="relative animate-slide-up">
            <span className={`absolute -left-[31px] flex h-5 w-5 items-center justify-center rounded-full ${style.dot} ${isLast ? 'ring-4 ring-brand-100 dark:ring-brand-900/40' : ''}`}>
              <Check size={11} className="text-white" strokeWidth={3} />
            </span>
            <p className="font-display text-sm font-semibold text-ink-800 dark:text-ink-100">{entry.status}</p>
            <p className="text-xs text-ink-500 dark:text-ink-400">{entry.action}{entry.actor ? ` · ${entry.actor}` : ''}</p>
            {entry.note && <p className="mt-1 rounded-lg bg-ink-50 dark:bg-ink-800/60 px-3 py-2 text-xs text-ink-600 dark:text-ink-300">{entry.note}</p>}
            <p className="mt-1 text-[11px] text-ink-400">{formatDateTime(entry.at)}</p>
          </li>
        )
      })}
    </ol>
  )
}
