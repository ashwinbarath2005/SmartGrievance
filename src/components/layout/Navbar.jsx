import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, Sun, Moon, LogOut, ChevronDown, UserCircle, Search } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { ROLE_LABELS } from './navConfig.js'
import NotificationDropdown from '../notifications/NotificationDropdown.jsx'

export default function Navbar({ title, onMenuClick, onGlobalSearch }) {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useApp()
  const { toast } = useToast()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  function handleLogout() {
    logout()
    toast('You have been logged out.', 'info')
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-ink-100 dark:border-ink-800 bg-white/90 dark:bg-ink-900/90 backdrop-blur px-4 py-3 sm:px-6">
      <button onClick={onMenuClick} aria-label="Open menu" className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-500 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800 lg:hidden">
        <Menu size={19} />
      </button>

      <h1 className="min-w-0 flex-1 truncate font-display text-base font-semibold text-ink-900 dark:text-white sm:text-lg">{title}</h1>

      {onGlobalSearch && (
        <div className="hidden md:block w-64">
          <div className="relative">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              onChange={(e) => onGlobalSearch(e.target.value)}
              placeholder="Search complaints…"
              aria-label="Search complaints"
              className="input pl-8 py-2 text-sm"
            />
          </div>
        </div>
      )}

      <button onClick={toggleTheme} aria-label="Toggle dark mode" className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-500 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800">
        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <NotificationDropdown />

      <div className="relative" ref={ref}>
        <button onClick={() => setMenuOpen((o) => !o)} className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-2 hover:bg-ink-100 dark:hover:bg-ink-800">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">{user.avatar}</div>
          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold leading-tight text-ink-800 dark:text-ink-100">{user.name}</p>
            <p className="text-[11px] leading-tight text-ink-400">{ROLE_LABELS[user.role]}</p>
          </div>
          <ChevronDown size={14} className="hidden text-ink-400 sm:block" />
        </button>
        {menuOpen && (
          <div className="absolute right-0 z-40 mt-2 w-48 animate-scale-in origin-top-right rounded-xl2 border border-ink-100 dark:border-ink-800 bg-white dark:bg-ink-900 py-1.5 shadow-card">
            <button onClick={() => { setMenuOpen(false); navigate('/profile') }} className="flex w-full items-center gap-2 px-4 py-2 text-sm text-ink-600 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-ink-800">
              <UserCircle size={16} /> Profile
            </button>
            <button onClick={handleLogout} className="flex w-full items-center gap-2 px-4 py-2 text-sm text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20">
              <LogOut size={16} /> Logout
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
