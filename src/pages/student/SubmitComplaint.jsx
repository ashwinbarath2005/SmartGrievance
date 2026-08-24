import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Send } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import { TextField, TextArea, SelectField } from '../../components/forms/FormField.jsx'
import FileDrop from '../../components/forms/FileDrop.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { PRIORITIES } from '../../utils/complaintUtils.js'

export default function SubmitComplaint() {
  const { user } = useAuth()
  const { categories, departments, addComplaint, addNotification } = useApp()
  const { toast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    category: '',
    department: user.department || '',
    priority: '',
    description: '',
    anonymous: false,
  })
  const [attachment, setAttachment] = useState(null)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
  }

  function validate() {
    const next = {}
    if (!form.title.trim()) next.title = 'Complaint title is required.'
    if (!form.category) next.category = 'Please select a category.'
    if (!form.department) next.department = 'Please select a department.'
    if (!form.priority) next.priority = 'Please select a priority.'
    if (!form.description.trim()) next.description = 'Description is required.'
    else if (form.description.trim().length < 20) next.description = 'Description must be at least 20 characters.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) {
      toast('Please fix the highlighted fields.', 'error')
      return
    }
    setSubmitting(true)
    const created = addComplaint({
      studentId: user.id,
      studentName: user.name,
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      department: form.department,
      priority: form.priority,
      anonymous: form.anonymous,
      attachment: attachment ? attachment.name : null,
    })
    addNotification({ userId: user.id, title: 'Complaint submitted successfully', message: `Your complaint ${created.complaintId} has been received and is pending review.`, link: `/student/complaints/${created.id}` })
    toast('Complaint submitted successfully.', 'success')
    setSubmitting(false)
    navigate(`/student/complaints/${created.id}`)
  }

  return (
    <DashboardLayout title="Submit a Complaint">
      <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-2xl space-y-5">
        <div className="card space-y-5 p-5 sm:p-6">
          <TextField label="Complaint Title" required placeholder="e.g. Wi-Fi unavailable in AI&DS lab 2" value={form.title} onChange={(e) => update('title', e.target.value)} error={errors.title} />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SelectField label="Category" required value={form.category} onChange={(e) => update('category', e.target.value)} options={categories.filter((c) => c.active).map((c) => c.name)} error={errors.category} />
            <SelectField label="Department" required value={form.department} onChange={(e) => update('department', e.target.value)} options={departments.filter((d) => d.active).map((d) => ({ value: d.id, label: d.name }))} error={errors.department} />
          </div>

          <SelectField label="Priority" required value={form.priority} onChange={(e) => update('priority', e.target.value)} options={PRIORITIES} error={errors.priority} />

          <TextArea label="Description" required placeholder="Describe the issue in detail — what happened, where, and since when." value={form.description} onChange={(e) => update('description', e.target.value)} error={errors.description} />

          <FileDrop value={attachment} onChange={setAttachment} />

          <label className="flex items-center gap-2.5 rounded-lg bg-ink-50 dark:bg-ink-800/60 px-3.5 py-3 text-sm text-ink-600 dark:text-ink-300">
            <input type="checkbox" checked={form.anonymous} onChange={(e) => update('anonymous', e.target.checked)} className="h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500" />
            Submit anonymously — your name will be hidden from staff handling this complaint.
          </label>
        </div>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
          <button type="submit" disabled={submitting} className="btn-primary">
            <Send size={16} /> Submit Complaint
          </button>
        </div>
      </form>
    </DashboardLayout>
  )
}
