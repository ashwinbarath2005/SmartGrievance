import { useParams, useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'
import { ArrowLeft, Paperclip, Building2, User, Calendar, EyeOff, Star } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import { StatusBadge, PriorityBadge } from '../../components/badges/Badge.jsx'
import StatusTimeline from '../../components/common/StatusTimeline.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import StarRating from '../../components/forms/StarRating.jsx'
import { TextArea } from '../../components/forms/FormField.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { formatDate, formatDateTime } from '../../utils/dateUtils.js'

export default function StudentComplaintDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { complaints, departmentName, submitFeedback } = useApp()
  const { toast } = useToast()

  const complaint = complaints.find((c) => c.id === id && c.studentId === user.id)

  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')

  if (!complaint) {
    return (
      <DashboardLayout title="Complaint not found">
        <EmptyState title="Complaint not found" description="This complaint doesn't exist or doesn't belong to your account." action={<Link to="/student/complaints" className="btn-primary">Back to my complaints</Link>} />
      </DashboardLayout>
    )
  }

  function handleFeedback(e) {
    e.preventDefault()
    if (rating === 0) {
      toast('Please select a star rating.', 'error')
      return
    }
    submitFeedback(complaint.id, { rating, comment: comment.trim() })
    toast('Feedback submitted. Thank you!', 'success')
  }

  return (
    <DashboardLayout title="Complaint Details">
      <button onClick={() => navigate('/student/complaints')} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-ink-500 dark:text-ink-400 hover:text-ink-700 dark:hover:text-ink-200">
        <ArrowLeft size={15} /> Back to my complaints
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
              <div>
                <p className="flex items-center gap-1.5 text-xs text-ink-400"><Building2 size={13} /> Department</p>
                <p className="mt-1 font-medium text-ink-700 dark:text-ink-200">{departmentName(complaint.department)}</p>
              </div>
              <div>
                <p className="text-xs text-ink-400">Category</p>
                <p className="mt-1 font-medium text-ink-700 dark:text-ink-200">{complaint.category}</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs text-ink-400"><Calendar size={13} /> Submitted</p>
                <p className="mt-1 font-medium text-ink-700 dark:text-ink-200">{formatDate(complaint.submittedAt)}</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs text-ink-400"><EyeOff size={13} /> Anonymous</p>
                <p className="mt-1 font-medium text-ink-700 dark:text-ink-200">{complaint.anonymous ? 'Yes' : 'No'}</p>
              </div>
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

          {complaint.status === 'Resolved' && (
            <div className="card p-5 sm:p-6">
              <h3 className="mb-3 font-display text-sm font-semibold text-ink-800 dark:text-ink-100">Resolution</h3>
              <p className="rounded-lg bg-emerald-50 dark:bg-emerald-900/20 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-300">{complaint.resolution}</p>
              <p className="mt-2 text-xs text-ink-400">Resolved on {formatDateTime(complaint.resolvedAt)} by {complaint.assignedStaffName}</p>

              <div className="mt-5 border-t border-ink-100 dark:border-ink-800 pt-5">
                <h4 className="mb-3 flex items-center gap-1.5 font-display text-sm font-semibold text-ink-800 dark:text-ink-100"><Star size={15} /> Your Feedback</h4>
                {complaint.feedback ? (
                  <div>
                    <StarRating value={complaint.feedback.rating} readOnly />
                    {complaint.feedback.comment && <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">"{complaint.feedback.comment}"</p>}
                  </div>
                ) : (
                  <form onSubmit={handleFeedback} className="space-y-3">
                    <StarRating value={rating} onChange={setRating} />
                    <TextArea placeholder="How was your experience with this resolution?" value={comment} onChange={(e) => setComment(e.target.value)} />
                    <button type="submit" className="btn-primary">Submit Feedback</button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="mb-3 font-display text-sm font-semibold text-ink-800 dark:text-ink-100">Assigned Staff</h3>
            {complaint.assignedStaffName ? (
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300">
                  <User size={16} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">{complaint.assignedStaffName}</p>
                  <p className="text-xs text-ink-400">{departmentName(complaint.department)}</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-ink-400">Not yet assigned to a staff member.</p>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
