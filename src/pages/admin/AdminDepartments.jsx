import { useState } from 'react'
import { Building2, Plus, Pencil, Power } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import Modal from '../../components/modals/Modal.jsx'
import { TextField } from '../../components/forms/FormField.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'

export default function AdminDepartments() {
  const { departments, complaints, addDepartment, updateDepartment } = useApp()
  const { toast } = useToast()

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', code: '' })

  function openAdd() { setEditing(null); setForm({ name: '', code: '' }); setModalOpen(true) }
  function openEdit(d) { setEditing(d); setForm({ name: d.name, code: d.code }); setModalOpen(true) }

  function handleSave(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.code.trim()) { toast('Name and code are required.', 'error'); return }
    if (editing) {
      updateDepartment(editing.id, form)
      toast('Department updated.', 'success')
    } else {
      addDepartment(form)
      toast('Department added.', 'success')
    }
    setModalOpen(false)
  }

  function toggle(d) {
    updateDepartment(d.id, { active: !d.active })
    toast(`${d.name} ${d.active ? 'deactivated' : 'activated'}.`, 'success')
  }

  return (
    <DashboardLayout title="Departments">
      <div className="mb-4 flex justify-end">
        <button onClick={openAdd} className="btn-primary"><Plus size={16} /> Add Department</button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {departments.map((d) => {
          const count = complaints.filter((c) => c.department === d.id).length
          return (
            <div key={d.id} className="card p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-300"><Building2 size={18} /></div>
                  <div>
                    <p className="font-display font-semibold text-ink-900 dark:text-white">{d.name}</p>
                    <p className="text-xs text-ink-400">{d.code} · {count} complaint{count !== 1 ? 's' : ''}</p>
                  </div>
                </div>
                <span className={`badge ${d.active ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-400'}`}>{d.active ? 'Active' : 'Inactive'}</span>
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={() => openEdit(d)} className="btn-secondary flex-1"><Pencil size={14} /> Edit</button>
                <button onClick={() => toggle(d)} className="btn-secondary flex-1"><Power size={14} /> {d.active ? 'Deactivate' : 'Activate'}</button>
              </div>
            </div>
          )
        })}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Department' : 'Add Department'}
        footer={<>
          <button className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
          <button className="btn-primary" onClick={handleSave}>{editing ? 'Save Changes' : 'Add Department'}</button>
        </>}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <TextField label="Department Name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <TextField label="Short Code" required placeholder="e.g. CSE" value={form.code} onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))} />
        </form>
      </Modal>
    </DashboardLayout>
  )
}
