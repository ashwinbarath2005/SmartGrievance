import { useState } from 'react'
import { Plus } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import Modal from '../../components/modals/Modal.jsx'
import { TextField, TextArea, SelectField } from '../../components/forms/FormField.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { formatDate } from '../../utils/dateUtils.js'
import { Megaphone } from 'lucide-react'

const CATEGORIES = ['General', 'Academic', 'Examination', 'Placement', 'Event', 'Emergency']
const PRIORITIES = ['Low', 'Medium', 'High']

export default function AdminAnnouncements() {
  const { announcements, addAnnouncement } = useApp()
  const { toast } = useToast()

  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', category: '', priority: '' })

  function handleSave(e) {
    e.preventDefault()
    if (!form.title.trim() || !form.description.trim() || !form.category || !form.priority) {
      toast('Please fill in all fields.', 'error')
      return
    }
    addAnnouncement(form)
    toast('Announcement created.', 'success')
    setModalOpen(false)
    setForm({ title: '', description: '', category: '', priority: '' })
  }

  const sorted = [...announcements].sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <DashboardLayout title="Announcements">
      <div className="mb-4 flex justify-end">
        <button onClick={() => setModalOpen(true)} className="btn-primary"><Plus size={16} /> New Announcement</button>
      </div>

      {sorted.length === 0 ? (
        <EmptyState icon={Megaphone} title="No announcements yet" />
      ) : (
        <div className="space-y-3">
          {sorted.map((a) => (
            <div key={a.id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">{a.category}</span>
                <span className="text-xs text-ink-400">{formatDate(a.date)}</span>
              </div>
              <h3 className="mt-2 font-display text-base font-semibold text-ink-900 dark:text-white">{a.title}</h3>
              <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">{a.description}</p>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="New Announcement"
        footer={<>
          <button className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
          <button className="btn-primary" onClick={handleSave}>Publish</button>
        </>}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <TextField label="Title" required value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
          <TextArea label="Description" required value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
          <div className="grid grid-cols-2 gap-4">
            <SelectField label="Category" required value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} options={CATEGORIES} />
            <SelectField label="Priority" required value={form.priority} onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value }))} options={PRIORITIES} />
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  )
}
