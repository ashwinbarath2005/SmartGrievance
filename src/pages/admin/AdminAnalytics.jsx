import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import { ChartCard, SimpleBarChart, SimplePieChart, TrendLineChart } from '../../components/charts/AnalyticsCharts.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { daysBetween } from '../../utils/dateUtils.js'

export default function AdminAnalytics() {
  const { complaints, categories, departments } = useApp()

  const byCategory = categories
    .map((cat) => ({ name: cat.name, value: complaints.filter((c) => c.category === cat.name).length }))
    .filter((d) => d.value > 0)

  const byDepartment = departments
    .map((d) => ({ name: d.code, value: complaints.filter((c) => c.department === d.id).length }))
    .filter((d) => d.value > 0)

  const byStatus = ['Pending', 'Under Review', 'Assigned', 'In Progress', 'Resolved', 'Rejected', 'Escalated']
    .map((s) => ({ name: s, value: complaints.filter((c) => c.status === s).length }))
    .filter((d) => d.value > 0)

  const monthly = Array.from({ length: 5 }, (_, i) => {
    const start = (4 - i) * 6
    const count = complaints.filter((c) => {
      const days = Math.floor((Date.now() - new Date(c.submittedAt).getTime()) / 86400000)
      return days >= start && days < start + 6
    }).length
    return { name: `Day ${start}-${start + 6}`, value: count }
  }).reverse()

  const resolvedByDept = departments.map((d) => {
    const deptResolved = complaints.filter((c) => c.department === d.id && c.status === 'Resolved' && c.resolvedAt)
    const avg = deptResolved.length
      ? +(deptResolved.reduce((sum, c) => sum + daysBetween(c.submittedAt, c.resolvedAt), 0) / deptResolved.length).toFixed(1)
      : 0
    return { name: d.code, value: avg }
  }).filter((d) => d.value > 0)

  const byPriority = ['Low', 'Medium', 'High', 'Critical'].map((p) => ({ name: p, value: complaints.filter((c) => c.priority === p).length }))

  return (
    <DashboardLayout title="Analytics">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ChartCard title="Complaints by category" subtitle="Distribution across grievance categories"><SimpleBarChart data={byCategory} color="#2745e8" /></ChartCard>
        <ChartCard title="Complaints by department" subtitle="Volume per department"><SimpleBarChart data={byDepartment} color="#0f8a7d" /></ChartCard>
        <ChartCard title="Complaints by status" subtitle="Current lifecycle breakdown"><SimplePieChart data={byStatus} /></ChartCard>
        <ChartCard title="Monthly complaints" subtitle="Submission volume over the last ~30 days"><TrendLineChart data={monthly} color="#c9822a" /></ChartCard>
        <ChartCard title="Average resolution time" subtitle="Days to resolve, by department"><SimpleBarChart data={resolvedByDept} color="#c23a4d" /></ChartCard>
        <ChartCard title="Priority distribution" subtitle="Complaints by assigned priority level"><SimplePieChart data={byPriority} /></ChartCard>
      </div>
    </DashboardLayout>
  )
}
