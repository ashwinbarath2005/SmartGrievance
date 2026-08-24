import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Paperclip, Building2, Calendar, User } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import { StatusBadge, PriorityBadge } from '../../components/badges/Badge.jsx'
import StatusTimeline from '../../components/common/StatusTimeline.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import { SelectField } from '../../components/forms/FormField.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { formatDate } from '../../utils/dateUtils.js'

export default function HodComplaintDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { complaints, users, departmentName, assignComplaint, updateComplaintFields, addNotification } = useApp()
  const { toast } = useToast()

  const complaint = complaints.find((c) => c.id === id && c.department === user.department)
  const [staffId, setStaffId] = useState(complaint?.assignedTo || '')
  const [priority, setPriority] = useState(complaint?.priority || '')

  if (!complaint) {
    return (
      <DashboardLayout title="Complaint not found">
        <EmptyState title="Complaint not found" description="This complaint isn't in your department." action={<Link to="/hod/complaints" className="btn-primary">Back to department complaints</Link>} />
      </DashboardLayout>
    )
  }

  const deptStaff = users.filter((u) => u.role === 'staff' && u.department === user.department && u.active)

  function handleAssign() {
    const staff = deptStaff.find((s) => s.id === staffId)
    if (!staff) { toast('Please select a staff member.', 'error'); return }
    assignComplaint(complaint.id, staff.id, staff.name, user.name)
    addNotification({ userId: staff.id, title: 'New complaint assigned', message: `${complaint.complaintId} "${complaint.title}" has been assigned to you.`, link: `/staff/complaints/${complaint.id}` })
    addNotification({ userId: complaint.studentId, title: 'Complaint assigned', message: `Your complaint ${complaint.complaintId} has been assigned to ${staff.name}.`, link: `/student/complaints/${complaint.id}` })
    toast(`Assigned to ${staff.name}.`, 'success')
  }

  function handlePriority() {
    if (!priority) return
    updateComplaintFields(complaint.id, { priority })
    toast('Priority updated.', 'success')
  }

  return (
    <DashboardLayout title="Complaint Details">
      <button onClick={() => navigate('/hod/complaints')} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-ink-500 dark:text-ink-400 hover:text-ink-700 dark:hover:text-ink-200">
        <ArrowLeft size={15} /> Back to department complaints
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

          <div className="card p-5 sm:p-6">
            <h3 className="mb-4 font-display text-sm font-semibold text-ink-800 dark:text-ink-100">Status Timeline</h3>
            <StatusTimeline timeline={complaint.timeline} />
          </div>
        </div>

        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="mb-3 font-display text-sm font-semibold text-ink-800 dark:text-ink-100">Assign to Staff</h3>
            <div className="space-y-3">
              <SelectField value={staffId} onChange={(e) => setStaffId(e.target.value)} options={deptStaff.map((s) => ({ value: s.id, label: s.name }))} placeholder="Select staff member" />
              <button onClick={handleAssign} className="btn-primary w-full">{complaint.assignedTo ? 'Reassign' : 'Assign'}</button>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="mb-3 font-display text-sm font-semibold text-ink-800 dark:text-ink-100">Update Priority</h3>
            <div className="space-y-3">
              <SelectField value={priority} onChange={(e) => setPriority(e.target.value)} options={['Low', 'Medium', 'High', 'Critical']} />
              <button onClick={handlePriority} className="btn-secondary w-full">Update Priority</button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
