import { useState, useMemo } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import FilterBar from '../../components/tables/FilterBar.jsx'
import ComplaintTable from '../../components/tables/ComplaintTable.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useApp } from '../../context/AppContext.jsx'

export default function HodComplaints() {
  const { user } = useAuth()
  const { complaints, categories } = useApp()

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [priority, setPriority] = useState('')
  const [category, setCategory] = useState('')

  const filtered = useMemo(() => {
    return complaints
      .filter((c) => c.department === user.department)
      .filter((c) => !status || c.status === status)
      .filter((c) => !priority || c.priority === priority)
      .filter((c) => !category || c.category === category)
      .filter((c) => {
        if (!search) return true
        const q = search.toLowerCase()
        return c.complaintId.toLowerCase().includes(q) || c.title.toLowerCase().includes(q) || c.studentName.toLowerCase().includes(q)
      })
      .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))
  }, [complaints, user.department, search, status, priority, category])

  return (
    <DashboardLayout title="Department Complaints">
      <div className="mb-4">
        <FilterBar search={search} onSearch={setSearch} status={status} onStatus={setStatus} priority={priority} onPriority={setPriority} category={category} onCategory={setCategory} categories={categories} />
      </div>
      <ComplaintTable complaints={filtered} basePath="/hod/complaints" showStudent showAssignee emptyLabel="No complaints in your department" />
    </DashboardLayout>
  )
}
