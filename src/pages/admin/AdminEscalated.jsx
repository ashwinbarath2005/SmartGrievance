import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import { PriorityBadge } from '../../components/badges/Badge.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { daysPending } from '../../utils/complaintUtils.js'
import { AlertTriangle } from 'lucide-react'

export default function AdminEscalated() {
  const { complaints, departmentName } = useApp()
  const navigate = useNavigate()

  const escalated = complaints.filter((c) => c.status === 'Escalated').sort((a, b) => daysPending(b) - daysPending(a))

  return (
    <DashboardLayout title="Escalated Complaints">
      <p className="mb-4 text-sm text-ink-500 dark:text-ink-400">Complaints that have exceeded the SLA window without resolution, across all departments.</p>
      {escalated.length === 0 ? (
        <EmptyState icon={AlertTriangle} title="No escalated complaints" description="Everything is on track." />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink-100 dark:border-ink-800 text-xs uppercase tracking-wide text-ink-400">
                <th className="px-4 py-3 font-medium">Complaint ID</th>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Department</th>
                <th className="px-4 py-3 font-medium">Days Pending</th>
                <th className="px-4 py-3 font-medium">Priority</th>
                <th className="px-4 py-3 font-medium">Assigned Staff</th>
              </tr>
            </thead>
            <tbody>
              {escalated.map((c) => (
                <tr key={c.id} onClick={() => navigate(`/admin/complaints/${c.id}`)} className="cursor-pointer border-b border-ink-50 dark:border-ink-800/60 last:border-0 hover:bg-ink-50 dark:hover:bg-ink-800/40">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-brand-700 dark:text-brand-400">{c.complaintId}</td>
                  <td className="max-w-[220px] truncate px-4 py-3 font-medium text-ink-800 dark:text-ink-100">{c.title}</td>
                  <td className="px-4 py-3 text-ink-500 dark:text-ink-400">{departmentName(c.department)}</td>
                  <td className="px-4 py-3 font-semibold text-rose-600 dark:text-rose-400">{daysPending(c)} days</td>
                  <td className="px-4 py-3"><PriorityBadge priority={c.priority} /></td>
                  <td className="px-4 py-3 text-ink-500 dark:text-ink-400">{c.assignedStaffName || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  )
}
