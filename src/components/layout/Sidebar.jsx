import { NavLink } from 'react-router-dom'
import { X, ShieldCheck } from 'lucide-react'
import { NAV_CONFIG, ROLE_LABELS } from './navConfig.js'
import { useAuth } from '../../context/AuthContext.jsx'

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth()
  const items = NAV_CONFIG[user.role] || []

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-ink-950/50 backdrop-blur-[1px] lg:hidden" onClick={onClose} aria-hidden="true" />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-ink-100 dark:border-ink-800 bg-white dark:bg-ink-900 transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
              <ShieldCheck size={19} />
            </div>
            <div>
              <p className="font-display text-sm font-bold leading-tight text-ink-900 dark:text-white">SmartGrievance</p>
              <p className="text-[11px] leading-tight text-ink-400">Smart University College</p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close menu" className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800 lg:hidden">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 pb-3">
          <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">{ROLE_LABELS[user.role]} workspace</span>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
          {items.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-soft'
                    : 'text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800'
                }`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-ink-100 dark:border-ink-800 px-5 py-4">
          <p className="text-[11px] text-ink-400">SmartGrievance v1.0 · Demo build</p>
        </div>
      </aside>
    </>
  )
}
