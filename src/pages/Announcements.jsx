import { useState, useMemo } from 'react'
import { Megaphone } from 'lucide-react'
import DashboardLayout from '../components/layout/DashboardLayout.jsx'
import SearchInput from '../components/forms/SearchInput.jsx'
import { Pill } from '../components/badges/Badge.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import { useApp } from '../context/AppContext.jsx'
import { formatDate } from '../utils/dateUtils.js'

const CATEGORY_TONES = {
  General: 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300',
  Academic: 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300',
  Examination: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  Placement: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  Event: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
  Emergency: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
}

export default function Announcements() {
  const { announcements } = useApp()
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return announcements
      .filter((a) => !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.description.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [announcements, search])

  return (
    <DashboardLayout title="Announcements">
      <div className="mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search announcements…" className="sm:w-72" />
      </div>
      {filtered.length === 0 ? (
        <EmptyState icon={Megaphone} title="No announcements found" />
      ) : (
        <div className="space-y-3">
          {filtered.map((a) => (
            <div key={a.id} className="card animate-slide-up p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`badge ${CATEGORY_TONES[a.category] || CATEGORY_TONES.General}`}>{a.category}</span>
                <span className="text-xs text-ink-400">{formatDate(a.date)}</span>
              </div>
              <h3 className="mt-2 font-display text-base font-semibold text-ink-900 dark:text-white">{a.title}</h3>
              <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">{a.description}</p>
              <p className="mt-3 text-xs text-ink-400">Posted by {a.author}</p>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
