import { ClipboardList, Clock, Loader2, CheckCircle2, AlertTriangle } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import StatCard from '../../components/cards/StatCard.jsx'
import { ChartCard, SimpleBarChart, SimplePieChart } from '../../components/charts/AnalyticsCharts.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useApp } from '../../context/AppContext.jsx'

export default function HodDashboard() {
  const { user } = useAuth()
  const { complaints, categories } = useApp()

  const deptComplaints = complaints.filter((c) => c.department === user.department)
  const pending = deptComplaints.filter((c) => ['Pending', 'Under Review', 'Assigned'].includes(c.status)).length
  const inProgress = deptComplaints.filter((c) => c.status === 'In Progress').length
  const resolved = deptComplaints.filter((c) => c.status === 'Resolved').length
  const escalated = deptComplaints.filter((c) => c.status === 'Escalated').length

  const byCategory = categories
    .map((cat) => ({ name: cat.name, value: deptComplaints.filter((c) => c.category === cat.name).length }))
    .filter((d) => d.value > 0)

  const byStatus = ['Pending', 'Under Review', 'Assigned', 'In Progress', 'Resolved', 'Escalated', 'Rejected']
    .map((s) => ({ name: s, value: deptComplaints.filter((c) => c.status === s).length }))
    .filter((d) => d.value > 0)

  const monthlyTrend = Array.from({ length: 4 }, (_, i) => {
    const label = `Week ${i + 1}`
    const start = (3 - i) * 7
    const count = deptComplaints.filter((c) => {
      const days = Math.floor((Date.now() - new Date(c.submittedAt).getTime()) / 86400000)
      return days >= start && days < start + 7
    }).length
    return { name: label, value: count }
  }).reverse()

  return (
    <DashboardLayout title="Department Dashboard">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={ClipboardList} label="Department Complaints" value={deptComplaints.length} tone="brand" />
        <StatCard icon={Clock} label="Pending" value={pending} tone="amber" />
        <StatCard icon={Loader2} label="In Progress" value={inProgress} tone="sky" />
        <StatCard icon={CheckCircle2} label="Resolved" value={resolved} tone="emerald" />
      </div>

      {escalated > 0 && (
        <div className="mt-4 flex items-center gap-2 rounded-xl2 border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
          <AlertTriangle size={16} /> {escalated} complaint{escalated !== 1 ? 's are' : ' is'} currently escalated in your department.
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <ChartCard title="Complaints by category"><SimpleBarChart data={byCategory} color="#2745e8" /></ChartCard>
        <ChartCard title="Complaints by status"><SimplePieChart data={byStatus} /></ChartCard>
        <ChartCard title="Weekly complaint trend"><SimpleBarChart data={monthlyTrend} color="#0f8a7d" /></ChartCard>
      </div>
    </DashboardLayout>
  )
}
