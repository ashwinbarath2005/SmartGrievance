import { useState } from 'react'
import { Tags, Plus, Pencil, Power, Trash2 } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import Modal from '../../components/modals/Modal.jsx'
import ConfirmDialog from '../../components/modals/ConfirmDialog.jsx'
import { TextField } from '../../components/forms/FormField.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'

export default function AdminCategories() {
  const { categories, complaints, addCategory, updateCategory, deleteCategory } = useApp()
  const { toast } = useToast()

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [name, setName] = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)

  function openAdd() { setEditing(null); setName(''); setModalOpen(true) }
  function openEdit(c) { setEditing(c); setName(c.name); setModalOpen(true) }

  function handleSave(e) {
    e.preventDefault()
    if (!name.trim()) { toast('Category name is required.', 'error'); return }
    if (editing) {
      updateCategory(editing.id, { name })
      toast('Category updated.', 'success')
    } else {
      addCategory({ name })
      toast('Category added.', 'success')
    }
    setModalOpen(false)
  }

  function toggle(c) {
    updateCategory(c.id, { active: !c.active })
    toast(`${c.name} ${c.active ? 'deactivated' : 'activated'}.`, 'success')
  }

  function handleDelete() {
    deleteCategory(deleteTarget.id)
    toast('Category deleted.', 'success')
    setDeleteTarget(null)
  }

  return (
    <DashboardLayout title="Categories">
      <div className="mb-4 flex justify-end">
        <button onClick={openAdd} className="btn-primary"><Plus size={16} /> Add Category</button>
      </div>

      <div className="card divide-y divide-ink-50 dark:divide-ink-800">
        {categories.map((c) => {
          const count = complaints.filter((x) => x.category === c.name).length
          return (
            <div key={c.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-300"><Tags size={16} /></div>
                <div>
                  <p className="font-medium text-ink-800 dark:text-ink-100">{c.name}</p>
                  <p className="text-xs text-ink-400">{count} complaint{count !== 1 ? 's' : ''}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`badge mr-2 ${c.active ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-400'}`}>{c.active ? 'Active' : 'Inactive'}</span>
                <button onClick={() => openEdit(c)} aria-label={`Edit ${c.name}`} className="rounded-md p-1.5 text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800"><Pencil size={15} /></button>
                <button onClick={() => toggle(c)} aria-label={`Toggle ${c.name}`} className="rounded-md p-1.5 text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800"><Power size={15} /></button>
                <button onClick={() => setDeleteTarget(c)} aria-label={`Delete ${c.name}`} className="rounded-md p-1.5 text-ink-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 hover:text-rose-500"><Trash2 size={15} /></button>
              </div>
            </div>
          )
        })}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Category' : 'Add Category'}
        size="sm"
        footer={<>
          <button className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
          <button className="btn-primary" onClick={handleSave}>{editing ? 'Save Changes' : 'Add Category'}</button>
        </>}
      >
        <form onSubmit={handleSave}>
          <TextField label="Category Name" required value={name} onChange={(e) => setName(e.target.value)} />
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete this category?"
        description={`"${deleteTarget?.name}" will be permanently removed. Existing complaints keep their category label.`}
        confirmLabel="Delete"
        danger
      />
    </DashboardLayout>
  )
}
