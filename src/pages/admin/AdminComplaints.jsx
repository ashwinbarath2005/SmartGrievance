import { useState, useMemo } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import FilterBar from '../../components/tables/FilterBar.jsx'
import ComplaintTable from '../../components/tables/ComplaintTable.jsx'
import { useApp } from '../../context/AppContext.jsx'

export default function AdminComplaints() {
  const { complaints, categories, departments } = useApp()

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [priority, setPriority] = useState('')
  const [category, setCategory] = useState('')
  const [dept, setDept] = useState('')

  const filtered = useMemo(() => {
    return complaints
      .filter((c) => !status || c.status === status)
      .filter((c) => !priority || c.priority === priority)
      .filter((c) => !category || c.category === category)
      .filter((c) => !dept || c.department === dept)
      .filter((c) => {
        if (!search) return true
        const q = search.toLowerCase()
        return c.complaintId.toLowerCase().includes(q) || c.title.toLowerCase().includes(q) || c.studentName.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
      })
      .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))
  }, [complaints, search, status, priority, category, dept])

  return (
    <DashboardLayout title="All Complaints">
      <div className="mb-4">
        <FilterBar
          search={search} onSearch={setSearch}
          status={status} onStatus={setStatus}
          priority={priority} onPriority={setPriority}
          category={category} onCategory={setCategory}
          categories={categories}
          extra={
            <select value={dept} onChange={(e) => setDept(e.target.value)} className="input sm:w-48" aria-label="Filter by department">
              <option value="">All departments</option>
              {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          }
        />
      </div>
      <p className="mb-3 text-sm text-ink-500 dark:text-ink-400">{filtered.length} complaint{filtered.length !== 1 ? 's' : ''}</p>
      <ComplaintTable complaints={filtered} basePath="/admin/complaints" showStudent showDepartment showAssignee />
    </DashboardLayout>
  )
}
