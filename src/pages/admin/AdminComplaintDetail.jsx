import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Paperclip, Building2, Calendar, User, AlertTriangle } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import { StatusBadge, PriorityBadge } from '../../components/badges/Badge.jsx'
import StatusTimeline from '../../components/common/StatusTimeline.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import ConfirmDialog from '../../components/modals/ConfirmDialog.jsx'
import { SelectField } from '../../components/forms/FormField.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { formatDate } from '../../utils/dateUtils.js'
import { STATUSES, PRIORITIES } from '../../utils/complaintUtils.js'

export default function AdminComplaintDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { complaints, users, departments, departmentName, assignComplaint, updateComplaintFields, changeComplaintStatus, addNotification } = useApp()
  const { toast } = useToast()

  const complaint = complaints.find((c) => c.id === id)
  const [staffId, setStaffId] = useState(complaint?.assignedTo || '')
  const [department, setDepartment] = useState(complaint?.department || '')
  const [priority, setPriority] = useState(complaint?.priority || '')
  const [status, setStatus] = useState('')
  const [escalateOpen, setEscalateOpen] = useState(false)

  if (!complaint) {
    return (
      <DashboardLayout title="Complaint not found">
        <EmptyState title="Complaint not found" action={<Link to="/admin/complaints" className="btn-primary">Back to all complaints</Link>} />
      </DashboardLayout>
    )
  }

  const staffOptions = users.filter((u) => u.role === 'staff' && u.department === department && u.active)

  function handleAssign() {
    const staff = users.find((s) => s.id === staffId)
    if (!staff) { toast('Please select a staff member.', 'error'); return }
    assignComplaint(complaint.id, staff.id, staff.name, 'Admin Office')
    addNotification({ userId: staff.id, title: 'New complaint assigned', message: `${complaint.complaintId} "${complaint.title}" has been assigned to you.`, link: `/staff/complaints/${complaint.id}` })
    addNotification({ userId: complaint.studentId, title: 'Complaint assigned', message: `Your complaint ${complaint.complaintId} has been assigned to ${staff.name}.`, link: `/student/complaints/${complaint.id}` })
    toast(`${complaint.assignedTo ? 'Reassigned' : 'Assigned'} to ${staff.name}.`, 'success')
  }

  function handleDepartment() {
    if (!department) return
    updateComplaintFields(complaint.id, { department })
    toast('Department updated.', 'success')
  }

  function handlePriority() {
    if (!priority) return
    updateComplaintFields(complaint.id, { priority })
    toast('Priority updated.', 'success')
  }

  function handleStatus() {
    if (!status) return
    changeComplaintStatus(complaint.id, { status, actor: 'Admin Office', action: `Status updated to ${status}` })
    addNotification({ userId: complaint.studentId, title: 'Complaint status updated', message: `Your complaint ${complaint.complaintId} is now "${status}".`, link: `/student/complaints/${complaint.id}` })
    toast(`Status updated to ${status}.`, 'success')
    setStatus('')
  }

  function handleEscalate() {
    changeComplaintStatus(complaint.id, { status: 'Escalated', actor: 'Admin Office', action: 'Manually escalated by admin' })
    toast('Complaint escalated.', 'success')
  }

  return (
    <DashboardLayout title="Complaint Details">
      <button onClick={() => navigate('/admin/complaints')} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-ink-500 dark:text-ink-400 hover:text-ink-700 dark:hover:text-ink-200">
        <ArrowLeft size={15} /> Back to all complaints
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
            {complaint.status !== 'Escalated' && !['Resolved', 'Rejected'].includes(complaint.status) && (
              <button onClick={() => setEscalateOpen(true)} className="btn-danger mt-4">
                <AlertTriangle size={15} /> Escalate Complaint
              </button>
            )}
          </div>

          <div className="card p-5 sm:p-6">
            <h3 className="mb-4 font-display text-sm font-semibold text-ink-800 dark:text-ink-100">Status Timeline</h3>
            <StatusTimeline timeline={complaint.timeline} />
          </div>
        </div>

        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="mb-3 font-display text-sm font-semibold text-ink-800 dark:text-ink-100">Department</h3>
            <div className="space-y-3">
              <SelectField value={department} onChange={(e) => { setDepartment(e.target.value); setStaffId('') }} options={departments.map((d) => ({ value: d.id, label: d.name }))} />
              <button onClick={handleDepartment} className="btn-secondary w-full">Update Department</button>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="mb-3 font-display text-sm font-semibold text-ink-800 dark:text-ink-100">Assign / Reassign Staff</h3>
            <div className="space-y-3">
              <SelectField value={staffId} onChange={(e) => setStaffId(e.target.value)} options={staffOptions.map((s) => ({ value: s.id, label: s.name }))} placeholder="Select staff member" />
              <button onClick={handleAssign} className="btn-primary w-full">{complaint.assignedTo ? 'Reassign' : 'Assign'}</button>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="mb-3 font-display text-sm font-semibold text-ink-800 dark:text-ink-100">Priority</h3>
            <div className="space-y-3">
              <SelectField value={priority} onChange={(e) => setPriority(e.target.value)} options={PRIORITIES} />
              <button onClick={handlePriority} className="btn-secondary w-full">Update Priority</button>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="mb-3 font-display text-sm font-semibold text-ink-800 dark:text-ink-100">Status</h3>
            <div className="space-y-3">
              <SelectField value={status} onChange={(e) => setStatus(e.target.value)} options={STATUSES} />
              <button onClick={handleStatus} className="btn-secondary w-full">Update Status</button>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={escalateOpen}
        onClose={() => setEscalateOpen(false)}
        onConfirm={handleEscalate}
        title="Escalate this complaint?"
        description="This will mark the complaint as escalated and surface it prominently on HOD and Admin dashboards."
        confirmLabel="Escalate"
        danger
      />
    </DashboardLayout>
  )
}
