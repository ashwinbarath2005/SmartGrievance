import {
  ClipboardList, Clock, Eye, Loader2, CheckCircle2, AlertTriangle, Timer, Percent, XCircle,
} from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import StatCard from '../../components/cards/StatCard.jsx'
import ComplaintTable from '../../components/tables/ComplaintTable.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { daysBetween } from '../../utils/dateUtils.js'

export default function AdminDashboard() {
  const { complaints } = useApp()

  const total = complaints.length
  const pending = complaints.filter((c) => c.status === 'Pending').length
  const underReview = complaints.filter((c) => c.status === 'Under Review').length
  const inProgress = complaints.filter((c) => c.status === 'In Progress').length
  const resolved = complaints.filter((c) => c.status === 'Resolved').length
  const escalated = complaints.filter((c) => c.status === 'Escalated').length

  const resolvedList = complaints.filter((c) => c.status === 'Resolved' && c.resolvedAt)
  const avgResolution = resolvedList.length
    ? (resolvedList.reduce((sum, c) => sum + daysBetween(c.submittedAt, c.resolvedAt), 0) / resolvedList.length).toFixed(1)
    : '—'
  const resolutionRate = total ? Math.round((resolved / total) * 100) : 0

  const recent = [...complaints].sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)).slice(0, 8)

  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={ClipboardList} label="Total Complaints" value={total} tone="brand" />
        <StatCard icon={Clock} label="Pending" value={pending} tone="amber" />
        <StatCard icon={Eye} label="Under Review" value={underReview} tone="ink" />
        <StatCard icon={Loader2} label="In Progress" value={inProgress} tone="sky" />
        <StatCard icon={CheckCircle2} label="Resolved" value={resolved} tone="emerald" />
        <StatCard icon={AlertTriangle} label="Escalated" value={escalated} tone="rose" />
        <StatCard icon={Timer} label="Avg. Resolution Time" value={avgResolution} suffix={avgResolution !== '—' ? 'days' : ''} tone="sky" />
        <StatCard icon={Percent} label="Resolution Rate" value={resolutionRate} suffix="%" tone="emerald" />
      </div>

      <div className="mt-6">
        <h2 className="mb-3 font-display text-base font-semibold text-ink-900 dark:text-white">Recent complaints</h2>
        <ComplaintTable complaints={recent} basePath="/admin/complaints" showStudent showDepartment />
      </div>
    </DashboardLayout>
  )
}
