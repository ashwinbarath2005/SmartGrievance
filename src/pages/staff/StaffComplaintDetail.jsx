import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Paperclip, Building2, Calendar, User, CheckCircle2 } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import { StatusBadge, PriorityBadge } from '../../components/badges/Badge.jsx'
import StatusTimeline from '../../components/common/StatusTimeline.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import ConfirmDialog from '../../components/modals/ConfirmDialog.jsx'
import { SelectField, TextArea } from '../../components/forms/FormField.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { formatDate } from '../../utils/dateUtils.js'

const STATUS_OPTIONS = ['Under Review', 'In Progress', 'Resolved', 'Rejected']

export default function StaffComplaintDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { complaints, departmentName, changeComplaintStatus, addNotification } = useApp()
  const { toast } = useToast()

  const complaint = complaints.find((c) => c.id === id && c.assignedTo === user.id)

  const [newStatus, setNewStatus] = useState('')
  const [actionTaken, setActionTaken] = useState('')
  const [remarks, setRemarks] = useState('')
  const [confirmOpen, setConfirmOpen] = useState(false)

  if (!complaint) {
    return (
      <DashboardLayout title="Complaint not found">
        <EmptyState title="Complaint not found" description="This complaint isn't assigned to you." action={<Link to="/staff/complaints" className="btn-primary">Back to assigned complaints</Link>} />
      </DashboardLayout>
    )
  }

  function applyUpdate() {
    if (!newStatus) {
      toast('Please select a status to update.', 'error')
      return
    }
    const note = [actionTaken.trim(), remarks.trim()].filter(Boolean).join(' — ')
    changeComplaintStatus(complaint.id, {
      status: newStatus,
      actor: user.name,
      action: newStatus === 'Resolved' ? 'Marked as resolved' : `Status updated to ${newStatus}`,
      note,
    })
    addNotification({
      userId: complaint.studentId,
      title: newStatus === 'Resolved' ? 'Complaint resolved' : 'Complaint status updated',
      message: `Your complaint ${complaint.complaintId} is now "${newStatus}".`,
      link: `/student/complaints/${complaint.id}`,
    })
    toast(`Complaint marked as ${newStatus}.`, 'success')
    setNewStatus('')
    setActionTaken('')
    setRemarks('')
  }

  return (
    <DashboardLayout title="Complaint Details">
      <button onClick={() => navigate('/staff/complaints')} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-ink-500 dark:text-ink-400 hover:text-ink-700 dark:hover:text-ink-200">
        <ArrowLeft size={15} /> Back to assigned complaints
      </button>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="card p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-semibold text-brand-700 dark:text-brand-400">{complaint.complaintId}</p>
                <h2 className="mt-1 font-display text-lg font-bold text-ink-900 dark:text-white">{complaint.title}</h2>
              </div>
              <div className="flex gap-2">
                <PriorityBadge priority={complaint.priority} />
                <StatusBadge status={complaint.status} />
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-600 dark:text-ink-300">{complaint.description}</p>

            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-ink-100 dark:border-ink-800 pt-4 text-sm sm:grid-cols-4">
              <div><p className="flex items-center gap-1.5 text-xs text-ink-400"><User size={13} /> Student</p><p className="mt-1 font-medium text-ink-700 dark:text-ink-200">{complaint.studentName}</p></div>
              <div><p className="flex items-center gap-1.5 text-xs text-ink-400"><Building2 size={13} /> Department</p><p className="mt-1 font-medium text-ink-700 dark:text-ink-200">{departmentName(complaint.department)}</p></div>
              <div><p className="text-xs text-ink-400">Category</p><p className="mt-1 font-medium text-ink-700 dark:text-ink-200">{complaint.category}</p></div>
              <div><p className="flex items-center gap-1.5 text-xs text-ink-400"><Calendar size={13} /> Submitted</p><p className="mt-1 font-medium text-ink-700 dark:text-ink-200">{formatDate(complaint.submittedAt)}</p></div>
            </div>

            {complaint.attachment && (
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-ink-50 dark:bg-ink-800/60 px-3.5 py-2.5 text-sm text-ink-600 dark:text-ink-300">
                <Paperclip size={15} /> {complaint.attachment}
              </div>
            )}
          </div>

          {!['Resolved', 'Rejected'].includes(complaint.status) && (
            <div className="card p-5 sm:p-6">
              <h3 className="mb-4 font-display text-sm font-semibold text-ink-800 dark:text-ink-100">Update Complaint</h3>
              <div className="space-y-4">
                <SelectField label="Update Status" value={newStatus} onChange={(e) => setNewStatus(e.target.value)} options={STATUS_OPTIONS} />
                <TextArea label="Action Taken" placeholder="Describe the action you have taken so far…" value={actionTaken} onChange={(e) => setActionTaken(e.target.value)} />
                <TextArea label="Internal Remarks" placeholder="Notes visible only within staff/HOD/admin views…" value={remarks} onChange={(e) => setRemarks(e.target.value)} />
                <div className="flex flex-wrap justify-end gap-2">
                  <button onClick={applyUpdate} className="btn-secondary">Update Status</button>
                  <button
                    onClick={() => { setNewStatus('Resolved'); setConfirmOpen(true) }}
                    className="btn-primary"
                  >
                    <CheckCircle2 size={16} /> Resolve Complaint
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="card p-5 sm:p-6">
            <h3 className="mb-4 font-display text-sm font-semibold text-ink-800 dark:text-ink-100">Status Timeline</h3>
            <StatusTimeline timeline={complaint.timeline} />
          </div>
        </div>

        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="mb-3 font-display text-sm font-semibold text-ink-800 dark:text-ink-100">Complainant</h3>
            <p className="text-sm text-ink-600 dark:text-ink-300">{complaint.anonymous ? 'Submitted anonymously' : complaint.studentName}</p>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={applyUpdate}
        title="Resolve this complaint?"
        description="This will mark the complaint as resolved and notify the student. Make sure you've filled in the action taken above."
        confirmLabel="Resolve Complaint"
      />
    </DashboardLayout>
  )
}
