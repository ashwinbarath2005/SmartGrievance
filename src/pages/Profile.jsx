import { useState } from 'react'
import { Save, CreditCard, Mail, Building2 } from 'lucide-react'
import DashboardLayout from '../components/layout/DashboardLayout.jsx'
import { TextField } from '../components/forms/FormField.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useApp } from '../context/AppContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { ROLE_LABELS } from '../components/layout/navConfig.js'

export default function Profile() {
  const { user, updateUser } = useAuth()
  const { departmentName, updateUserRecord } = useApp()
  const { toast } = useToast()

  const [name, setName] = useState(user.name)
  const [phone, setPhone] = useState(user.phone || '')

  function handleSave(e) {
    e.preventDefault()
    updateUser({ name, phone })
    updateUserRecord(user.id, { name, phone })
    toast('Profile updated successfully.', 'success')
  }

  return (
    <DashboardLayout title="Profile">
      <div className="mx-auto max-w-2xl">
        <div className="card p-6">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-xl font-bold text-white">{user.avatar}</div>
            <div>
              <p className="font-display text-lg font-bold text-ink-900 dark:text-white">{user.name}</p>
              <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">{ROLE_LABELS[user.role]}</span>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <TextField label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="label flex items-center gap-1.5"><Mail size={13} /> Email</label>
                <input className="input opacity-70" value={user.email} disabled />
              </div>
              <TextField label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="label flex items-center gap-1.5"><Building2 size={13} /> Department</label>
                <input className="input opacity-70" value={departmentName(user.department)} disabled />
              </div>
              <div>
                <label className="label flex items-center gap-1.5"><CreditCard size={13} /> {user.role === 'student' ? 'Student ID' : 'Employee ID'}</label>
                <input className="input opacity-70" value={user.studentId || user.employeeId || '—'} disabled />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button type="submit" className="btn-primary"><Save size={16} /> Save Changes</button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}
