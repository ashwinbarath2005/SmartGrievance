import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import StatCard from '../../components/cards/StatCard.jsx'
import { ChartCard, SimpleBarChart, TrendLineChart } from '../../components/charts/AnalyticsCharts.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { TrendingUp, Timer, Percent } from 'lucide-react'
import { daysBetween } from '../../utils/dateUtils.js'

export default function HodReports() {
  const { user } = useAuth()
  const { complaints } = useApp()

  const dept = complaints.filter((c) => c.department === user.department)
  const resolvedList = dept.filter((c) => c.status === 'Resolved' && c.resolvedAt)
  const avgResolution = resolvedList.length
    ? (resolvedList.reduce((sum, c) => sum + daysBetween(c.submittedAt, c.resolvedAt), 0) / resolvedList.length).toFixed(1)
    : '—'
  const resolutionRate = dept.length ? Math.round((resolvedList.length / dept.length) * 100) : 0

  const byPriority = ['Low', 'Medium', 'High', 'Critical'].map((p) => ({ name: p, value: dept.filter((c) => c.priority === p).length }))

  const trend = Array.from({ length: 6 }, (_, i) => {
    const start = (5 - i) * 5
    const count = dept.filter((c) => {
      const days = Math.floor((Date.now() - new Date(c.submittedAt).getTime()) / 86400000)
      return days >= start && days < start + 5
    }).length
    return { name: `Day ${start}-${start + 5}`, value: count }
  }).reverse()

  return (
    <DashboardLayout title="Department Reports">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard icon={TrendingUp} label="Total Complaints" value={dept.length} tone="brand" />
        <StatCard icon={Timer} label="Avg. Resolution Time" value={avgResolution} suffix={avgResolution !== '—' ? 'days' : ''} tone="sky" />
        <StatCard icon={Percent} label="Resolution Rate" value={resolutionRate} suffix="%" tone="emerald" />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ChartCard title="Priority distribution"><SimpleBarChart data={byPriority} color="#c9822a" /></ChartCard>
        <ChartCard title="Submission trend"><TrendLineChart data={trend} color="#2745e8" /></ChartCard>
      </div>
    </DashboardLayout>
  )
}
