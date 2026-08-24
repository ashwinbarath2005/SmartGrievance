import { ClipboardList, Clock, Loader2, CheckCircle2, AlertOctagon } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import StatCard from '../../components/cards/StatCard.jsx'
import ComplaintTable from '../../components/tables/ComplaintTable.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useApp } from '../../context/AppContext.jsx'

export default function StaffDashboard() {
  const { user } = useAuth()
  const { complaints } = useApp()

  const mine = complaints.filter((c) => c.assignedTo === user.id)
  const pending = mine.filter((c) => ['Assigned', 'Under Review'].includes(c.status)).length
  const inProgress = mine.filter((c) => c.status === 'In Progress').length
  const resolved = mine.filter((c) => c.status === 'Resolved').length
  const highPriority = mine.filter((c) => ['High', 'Critical'].includes(c.priority) && !['Resolved', 'Rejected'].includes(c.status)).length
  const recent = [...mine].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 8)

  return (
    <DashboardLayout title={`Welcome, ${user.name.split(' ').slice(-1)[0]}`}>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={ClipboardList} label="Assigned Complaints" value={mine.length} tone="brand" />
        <StatCard icon={Clock} label="Pending" value={pending} tone="amber" />
        <StatCard icon={Loader2} label="In Progress" value={inProgress} tone="sky" />
        <StatCard icon={CheckCircle2} label="Resolved" value={resolved} tone="emerald" />
      </div>

      {highPriority > 0 && (
        <div className="mt-4 flex items-center gap-2 rounded-xl2 border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
          <AlertOctagon size={16} /> You have {highPriority} high-priority complaint{highPriority !== 1 ? 's' : ''} awaiting action.
        </div>
      )}

      <div className="mt-6">
        <h2 className="mb-3 font-display text-base font-semibold text-ink-900 dark:text-white">Your complaints</h2>
        <ComplaintTable complaints={recent} basePath="/staff/complaints" showStudent emptyLabel="No complaints assigned yet" />
      </div>
    </DashboardLayout>
  )
}
