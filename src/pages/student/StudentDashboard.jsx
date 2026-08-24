import { useNavigate } from 'react-router-dom'
import { ListChecks, Clock, Loader2, CheckCircle2, FilePlus2, Megaphone, Search } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import StatCard from '../../components/cards/StatCard.jsx'
import ComplaintTable from '../../components/tables/ComplaintTable.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import { StatusBadge } from '../../components/badges/Badge.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { formatDate } from '../../utils/dateUtils.js'

export default function StudentDashboard() {
  const { user } = useAuth()
  const { complaints, announcements } = useApp()
  const navigate = useNavigate()

  const mine = complaints.filter((c) => c.studentId === user.id)
  const pending = mine.filter((c) => ['Pending', 'Under Review', 'Assigned'].includes(c.status)).length
  const inProgress = mine.filter((c) => c.status === 'In Progress').length
  const resolved = mine.filter((c) => c.status === 'Resolved').length
  const recent = [...mine].sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)).slice(0, 5)

  const quickActions = [
    { label: 'Submit Complaint', icon: FilePlus2, to: '/student/complaints/new' },
    { label: 'My Complaints', icon: ListChecks, to: '/student/complaints' },
    { label: 'Track Complaint', icon: Search, to: '/student/complaints' },
    { label: 'View Announcements', icon: Megaphone, to: '/announcements' },
  ]

  return (
    <DashboardLayout title={`Welcome back, ${user.name.split(' ')[0]}`}>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={ListChecks} label="Total Complaints" value={mine.length} tone="brand" />
        <StatCard icon={Clock} label="Pending" value={pending} tone="amber" />
        <StatCard icon={Loader2} label="In Progress" value={inProgress} tone="sky" />
        <StatCard icon={CheckCircle2} label="Resolved" value={resolved} tone="emerald" />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {quickActions.map((a) => (
          <button key={a.label} onClick={() => navigate(a.to)} className="card flex flex-col items-center gap-2 p-4 text-center transition-transform hover:-translate-y-0.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-300">
              <a.icon size={18} />
            </div>
            <span className="text-xs font-semibold text-ink-700 dark:text-ink-200">{a.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-white">Recent complaints</h2>
            <button onClick={() => navigate('/student/complaints')} className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline">View all</button>
          </div>
          <ComplaintTable complaints={recent} basePath="/student/complaints" />
        </div>

        <div>
          <h2 className="mb-3 font-display text-base font-semibold text-ink-900 dark:text-white">Announcements</h2>
          <div className="card divide-y divide-ink-50 dark:divide-ink-800">
            {announcements.slice(0, 4).map((a) => (
              <div key={a.id} className="p-4">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">{a.category}</span>
                  <span className="text-[11px] text-ink-400">{formatDate(a.date)}</span>
                </div>
                <p className="text-sm font-medium text-ink-800 dark:text-ink-100">{a.title}</p>
              </div>
            ))}
            {announcements.length === 0 && <div className="p-4"><EmptyState title="No announcements" /></div>}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
