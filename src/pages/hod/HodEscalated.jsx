import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import ComplaintTable from '../../components/tables/ComplaintTable.jsx'
import { Pill } from '../../components/badges/Badge.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { daysPending } from '../../utils/complaintUtils.js'

export default function HodEscalated() {
  const { user } = useAuth()
  const { complaints } = useApp()

  const escalated = complaints
    .filter((c) => c.department === user.department && c.status === 'Escalated')
    .sort((a, b) => daysPending(b) - daysPending(a))

  return (
    <DashboardLayout title="Escalated Complaints">
      <div className="mb-4 flex items-center gap-2">
        <Pill className="bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">{escalated.length} escalated</Pill>
        <p className="text-sm text-ink-500 dark:text-ink-400">Complaints pending more than 7 days without resolution.</p>
      </div>
      <ComplaintTable complaints={escalated} basePath="/hod/complaints" showStudent showAssignee emptyLabel="No escalated complaints in your department" />
    </DashboardLayout>
  )
}
