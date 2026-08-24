import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, CheckCheck } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { timeAgo } from '../../utils/dateUtils.js'
import EmptyState from '../common/EmptyState.jsx'

export default function NotificationDropdown() {
  const { user } = useAuth()
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const navigate = useNavigate()

  const mine = notifications.filter((n) => n.userId === user.id).sort((a, b) => new Date(b.at) - new Date(a.at))
  const unread = mine.filter((n) => !n.read).length

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Notifications"
        className="relative flex h-9 w-9 items-center justify-center rounded-lg text-ink-500 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800"
      >
        <Bell size={18} />
        {unread > 0 && (
          <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-ink-900" />
        )}
      </button>
      {open && (
        <div className="absolute right-0 z-40 mt-2 w-80 max-w-[90vw] animate-scale-in origin-top-right rounded-xl2 border border-ink-100 dark:border-ink-800 bg-white dark:bg-ink-900 shadow-card">
          <div className="flex items-center justify-between border-b border-ink-100 dark:border-ink-800 px-4 py-3">
            <p className="font-display text-sm font-semibold text-ink-800 dark:text-white">Notifications</p>
            {unread > 0 && (
              <button onClick={() => markAllNotificationsRead(user.id)} className="flex items-center gap-1 text-xs font-medium text-brand-600 dark:text-brand-400 hover:underline">
                <CheckCheck size={13} /> Mark all read
              </button>
            )}
          </div>
          <div className="max-h-80 overflow-y-auto">
            {mine.length === 0 ? (
              <div className="px-4 py-6">
                <EmptyState title="No notifications" description="You're all caught up." />
              </div>
            ) : (
              mine.slice(0, 10).map((n) => (
                <button
                  key={n.id}
                  onClick={() => { markNotificationRead(n.id); setOpen(false); if (n.link) navigate(n.link) }}
                  className={`flex w-full flex-col gap-0.5 border-b border-ink-50 dark:border-ink-800/60 px-4 py-3 text-left last:border-0 hover:bg-ink-50 dark:hover:bg-ink-800/60 ${!n.read ? 'bg-brand-50/50 dark:bg-brand-900/10' : ''}`}
                >
                  <div className="flex items-center gap-2">
                    {!n.read && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />}
                    <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">{n.title}</p>
                  </div>
                  <p className="line-clamp-2 text-xs text-ink-500 dark:text-ink-400">{n.message}</p>
                  <p className="text-[11px] text-ink-400">{timeAgo(n.at)}</p>
                </button>
              ))
            )}
          </div>
          <div className="border-t border-ink-100 dark:border-ink-800 px-4 py-2 text-center">
            <button onClick={() => { setOpen(false); navigate('/notifications') }} className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline">
              View all notifications
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
