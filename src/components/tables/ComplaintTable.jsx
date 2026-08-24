import { useNavigate } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { StatusBadge, PriorityBadge } from '../badges/Badge.jsx'
import { formatDate } from '../../utils/dateUtils.js'
import EmptyState from '../common/EmptyState.jsx'
import { Inbox } from 'lucide-react'

export default function ComplaintTable({ complaints, basePath, showStudent = false, showDepartment = false, showAssignee = false, emptyLabel = 'No complaints found' }) {
  const navigate = useNavigate()

  if (complaints.length === 0) {
    return <EmptyState icon={Inbox} title={emptyLabel} description="Try adjusting your filters or search terms." />
  }

  return (
    <div>
      {/* Desktop table */}
      <div className="card hidden overflow-x-auto md:block">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-ink-100 dark:border-ink-800 text-xs uppercase tracking-wide text-ink-400">
              <th className="px-4 py-3 font-medium">Complaint ID</th>
              <th className="px-4 py-3 font-medium">Title</th>
              {showStudent && <th className="px-4 py-3 font-medium">Student</th>}
              {showDepartment && <th className="px-4 py-3 font-medium">Department</th>}
              {showAssignee && <th className="px-4 py-3 font-medium">Assigned To</th>}
              <th className="px-4 py-3 font-medium">Priority</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Submitted</th>
              <th className="px-4 py-3 font-medium sr-only">Action</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((c) => (
              <tr
                key={c.id}
                onClick={() => navigate(`${basePath}/${c.id}`)}
                className="cursor-pointer border-b border-ink-50 dark:border-ink-800/60 last:border-0 hover:bg-ink-50 dark:hover:bg-ink-800/40"
              >
                <td className="px-4 py-3 font-mono text-xs font-semibold text-brand-700 dark:text-brand-400">{c.complaintId}</td>
                <td className="max-w-[220px] truncate px-4 py-3 font-medium text-ink-800 dark:text-ink-100">{c.title}</td>
                {showStudent && <td className="px-4 py-3 text-ink-500 dark:text-ink-400">{c.studentName}</td>}
                {showDepartment && <td className="px-4 py-3 text-ink-500 dark:text-ink-400">{c.department}</td>}
                {showAssignee && <td className="px-4 py-3 text-ink-500 dark:text-ink-400">{c.assignedStaffName || '—'}</td>}
                <td className="px-4 py-3"><PriorityBadge priority={c.priority} /></td>
                <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                <td className="px-4 py-3 text-ink-500 dark:text-ink-400">{formatDate(c.submittedAt)}</td>
                <td className="px-4 py-3 text-right"><ChevronRight size={16} className="text-ink-300" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="flex flex-col gap-3 md:hidden">
        {complaints.map((c) => (
          <button
            key={c.id}
            onClick={() => navigate(`${basePath}/${c.id}`)}
            className="card flex flex-col gap-2 p-4 text-left animate-slide-up"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-brand-700 dark:text-brand-400">{c.complaintId}</span>
              <StatusBadge status={c.status} />
            </div>
            <p className="font-medium text-ink-800 dark:text-ink-100">{c.title}</p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-500 dark:text-ink-400">
              <PriorityBadge priority={c.priority} />
              <span>·</span>
              <span>{c.category}</span>
              <span>·</span>
              <span>{formatDate(c.submittedAt)}</span>
            </div>
            {showStudent && <p className="text-xs text-ink-400">By {c.studentName}</p>}
          </button>
        ))}
      </div>
    </div>
  )
}
