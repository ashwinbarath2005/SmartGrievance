import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { FilePlus2 } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import FilterBar from '../../components/tables/FilterBar.jsx'
import ComplaintTable from '../../components/tables/ComplaintTable.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useApp } from '../../context/AppContext.jsx'

export default function MyComplaints() {
  const { user } = useAuth()
  const { complaints, categories } = useApp()
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [priority, setPriority] = useState('')
  const [category, setCategory] = useState('')

  const filtered = useMemo(() => {
    return complaints
      .filter((c) => c.studentId === user.id)
      .filter((c) => !status || c.status === status)
      .filter((c) => !priority || c.priority === priority)
      .filter((c) => !category || c.category === category)
      .filter((c) => {
        if (!search) return true
        const q = search.toLowerCase()
        return c.complaintId.toLowerCase().includes(q) || c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
      })
      .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))
  }, [complaints, user.id, search, status, priority, category])

  return (
    <DashboardLayout title="My Complaints">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm text-ink-500 dark:text-ink-400">{filtered.length} complaint{filtered.length !== 1 ? 's' : ''}</p>
        <button onClick={() => navigate('/student/complaints/new')} className="btn-primary">
          <FilePlus2 size={16} /> New Complaint
        </button>
      </div>
      <div className="mb-4">
        <FilterBar search={search} onSearch={setSearch} status={status} onStatus={setStatus} priority={priority} onPriority={setPriority} category={category} onCategory={setCategory} categories={categories} />
      </div>
      <ComplaintTable complaints={filtered} basePath="/student/complaints" emptyLabel="No complaints yet" />
    </DashboardLayout>
  )
}
