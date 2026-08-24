import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { Users2 } from 'lucide-react'

export default function HodWorkload() {
  const { user } = useAuth()
  const { users, complaints } = useApp()

  const deptStaff = users.filter((u) => u.role === 'staff' && u.department === user.department)

  const rows = deptStaff.map((staff) => {
    const assigned = complaints.filter((c) => c.assignedTo === staff.id)
    return {
      staff,
      assigned: assigned.length,
      inProgress: assigned.filter((c) => c.status === 'In Progress').length,
      resolved: assigned.filter((c) => c.status === 'Resolved').length,
    }
  })

  return (
    <DashboardLayout title="Staff Workload">
      {rows.length === 0 ? (
        <EmptyState icon={Users2} title="No staff in your department yet" />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink-100 dark:border-ink-800 text-xs uppercase tracking-wide text-ink-400">
                <th className="px-4 py-3 font-medium">Staff</th>
                <th className="px-4 py-3 font-medium">Assigned</th>
                <th className="px-4 py-3 font-medium">In Progress</th>
                <th className="px-4 py-3 font-medium">Resolved</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.staff.id} className="border-b border-ink-50 dark:border-ink-800/60 last:border-0">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/40 text-xs font-bold text-brand-700 dark:text-brand-300">{r.staff.avatar}</div>
                      <span className="font-medium text-ink-800 dark:text-ink-100">{r.staff.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-600 dark:text-ink-300">{r.assigned}</td>
                  <td className="px-4 py-3 text-ink-600 dark:text-ink-300">{r.inProgress}</td>
                  <td className="px-4 py-3 text-ink-600 dark:text-ink-300">{r.resolved}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  )
}
