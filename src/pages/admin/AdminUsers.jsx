import { useState, useMemo } from 'react'
import { UserPlus, Pencil, Power } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import SearchInput from '../../components/forms/SearchInput.jsx'
import Modal from '../../components/modals/Modal.jsx'
import ConfirmDialog from '../../components/modals/ConfirmDialog.jsx'
import { TextField, SelectField } from '../../components/forms/FormField.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'

const TABS = [
  { key: 'student', label: 'Students' },
  { key: 'staff', label: 'Faculty' },
  { key: 'hod', label: 'HODs' },
]

function initials(name) {
  return name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()
}

export default function AdminUsers() {
  const { users, departments, addUser, updateUserRecord } = useApp()
  const { toast } = useToast()

  const [tab, setTab] = useState('student')
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [confirmTarget, setConfirmTarget] = useState(null)

  const [form, setForm] = useState({ name: '', email: '', phone: '', department: '' })

  const filtered = useMemo(() => {
    return users
      .filter((u) => u.role === tab)
      .filter((u) => !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
  }, [users, tab, search])

  function openAdd() {
    setEditing(null)
    setForm({ name: '', email: '', phone: '', department: departments[0]?.id || '' })
    setModalOpen(true)
  }

  function openEdit(user) {
    setEditing(user)
    setForm({ name: user.name, email: user.email, phone: user.phone || '', department: user.department })
    setModalOpen(true)
  }

  function handleSave(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) {
      toast('Name and email are required.', 'error')
      return
    }
    if (editing) {
      updateUserRecord(editing.id, form)
      toast('User updated.', 'success')
    } else {
      addUser({ ...form, role: tab, avatar: initials(form.name), password: `${tab}123`, [tab === 'student' ? 'studentId' : 'employeeId']: `${tab.toUpperCase()}${Math.floor(1000 + Math.random() * 9000)}` })
      toast('User created.', 'success')
    }
    setModalOpen(false)
  }

  function toggleActive(user) {
    updateUserRecord(user.id, { active: !user.active })
    toast(`${user.name} ${user.active ? 'deactivated' : 'activated'}.`, 'success')
    setConfirmTarget(null)
  }

  return (
    <DashboardLayout title="User Management">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-lg bg-ink-100 dark:bg-ink-800 p-1">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${tab === t.key ? 'bg-white dark:bg-ink-900 text-brand-700 dark:text-brand-300 shadow-soft' : 'text-ink-500 dark:text-ink-400'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button onClick={openAdd} className="btn-primary"><UserPlus size={16} /> Add User</button>
      </div>

      <div className="mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search by name or email…" className="sm:w-72" />
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No users found" />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink-100 dark:border-ink-800 text-xs uppercase tracking-wide text-ink-400">
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Department</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-b border-ink-50 dark:border-ink-800/60 last:border-0">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/40 text-xs font-bold text-brand-700 dark:text-brand-300">{u.avatar}</div>
                      <span className="font-medium text-ink-800 dark:text-ink-100">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-500 dark:text-ink-400">{u.email}</td>
                  <td className="px-4 py-3 text-ink-500 dark:text-ink-400">{departments.find((d) => d.id === u.department)?.name || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`badge ${u.active ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-400'}`}>{u.active ? 'Active' : 'Inactive'}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1.5">
                      <button onClick={() => openEdit(u)} aria-label={`Edit ${u.name}`} className="rounded-md p-1.5 text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800"><Pencil size={15} /></button>
                      <button onClick={() => setConfirmTarget(u)} aria-label={`Toggle status for ${u.name}`} className="rounded-md p-1.5 text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800"><Power size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit User' : 'Add User'}
        footer={<>
          <button className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
          <button className="btn-primary" onClick={handleSave}>{editing ? 'Save Changes' : 'Create User'}</button>
        </>}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <TextField label="Full Name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <TextField label="Email" type="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          <TextField label="Phone" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          <SelectField label="Department" value={form.department} onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))} options={departments.map((d) => ({ value: d.id, label: d.name }))} />
        </form>
      </Modal>

      <ConfirmDialog
        open={!!confirmTarget}
        onClose={() => setConfirmTarget(null)}
        onConfirm={() => toggleActive(confirmTarget)}
        title={confirmTarget?.active ? 'Deactivate this user?' : 'Activate this user?'}
        description={confirmTarget?.active ? `${confirmTarget?.name} will no longer be able to log in.` : `${confirmTarget?.name} will regain access to their account.`}
        confirmLabel={confirmTarget?.active ? 'Deactivate' : 'Activate'}
        danger={confirmTarget?.active}
      />
    </DashboardLayout>
  )
}
