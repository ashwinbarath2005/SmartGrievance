import { useNavigate } from 'react-router-dom'
import { Bell, CheckCheck } from 'lucide-react'
import DashboardLayout from '../components/layout/DashboardLayout.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useApp } from '../context/AppContext.jsx'
import { timeAgo } from '../utils/dateUtils.js'

export default function Notifications() {
  const { user } = useAuth()
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp()
  const navigate = useNavigate()

  const mine = notifications.filter((n) => n.userId === user.id).sort((a, b) => new Date(b.at) - new Date(a.at))
  const unread = mine.filter((n) => !n.read).length

  return (
    <DashboardLayout title="Notifications">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-ink-500 dark:text-ink-400">{unread} unread of {mine.length}</p>
        {unread > 0 && (
          <button onClick={() => markAllNotificationsRead(user.id)} className="btn-secondary">
            <CheckCheck size={15} /> Mark all as read
          </button>
        )}
      </div>

      {mine.length === 0 ? (
        <EmptyState icon={Bell} title="No notifications yet" description="Updates about your complaints and college announcements will show up here." />
      ) : (
        <div className="card divide-y divide-ink-50 dark:divide-ink-800">
          {mine.map((n) => (
            <button
              key={n.id}
              onClick={() => { markNotificationRead(n.id); if (n.link) navigate(n.link) }}
              className={`flex w-full items-start gap-3 px-5 py-4 text-left hover:bg-ink-50 dark:hover:bg-ink-800/40 ${!n.read ? 'bg-brand-50/40 dark:bg-brand-900/10' : ''}`}
            >
              <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${!n.read ? 'bg-brand-500' : 'bg-transparent'}`} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">{n.title}</p>
                <p className="mt-0.5 text-sm text-ink-500 dark:text-ink-400">{n.message}</p>
                <p className="mt-1 text-xs text-ink-400">{timeAgo(n.at)}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
