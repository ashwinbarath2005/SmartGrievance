import { useState } from 'react'
import { Save, RotateCcw, Sun, Moon } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout.jsx'
import ConfirmDialog from '../../components/modals/ConfirmDialog.jsx'
import { TextField, SelectField } from '../../components/forms/FormField.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { PRIORITIES } from '../../utils/complaintUtils.js'

export default function AdminSettings() {
  const { settings, updateSettings, resetDemo, theme, toggleTheme } = useApp()
  const { toast } = useToast()

  const [form, setForm] = useState(settings)
  const [resetOpen, setResetOpen] = useState(false)

  function handleSave(e) {
    e.preventDefault()
    updateSettings(form)
    toast('System settings updated.', 'success')
  }

  function handleReset() {
    resetDemo()
    toast('Demo data has been reset to its original state.', 'success')
  }

  return (
    <DashboardLayout title="System Settings">
      <div className="mx-auto max-w-2xl space-y-5">
        <form onSubmit={handleSave} className="card space-y-4 p-6">
          <h3 className="font-display text-sm font-semibold text-ink-800 dark:text-ink-100">System Settings</h3>
          <TextField label="College Name" value={form.collegeName} onChange={(e) => setForm((f) => ({ ...f, collegeName: e.target.value }))} />
          <TextField label="Complaint ID Prefix" value={form.complaintPrefix} onChange={(e) => setForm((f) => ({ ...f, complaintPrefix: e.target.value }))} />
          <TextField type="number" min="1" label="Escalation Days" value={form.escalationDays} onChange={(e) => setForm((f) => ({ ...f, escalationDays: Number(e.target.value) }))} />
          <SelectField label="Default Complaint Priority" value={form.defaultPriority} onChange={(e) => setForm((f) => ({ ...f, defaultPriority: e.target.value }))} options={PRIORITIES} />
          <div className="flex justify-end">
            <button type="submit" className="btn-primary"><Save size={16} /> Save Settings</button>
          </div>
        </form>

        <div className="card p-6">
          <h3 className="font-display text-sm font-semibold text-ink-800 dark:text-ink-100">Theme</h3>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Currently using {theme === 'dark' ? 'dark' : 'light'} mode.</p>
          <button onClick={toggleTheme} className="btn-secondary mt-3">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            Switch to {theme === 'dark' ? 'light' : 'dark'} mode
          </button>
        </div>

        <div className="card border-rose-200 dark:border-rose-900 p-6">
          <h3 className="font-display text-sm font-semibold text-rose-600 dark:text-rose-400">Demo Data</h3>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Reset all complaints, users, and settings back to the original seeded demo data. This cannot be undone.</p>
          <button onClick={() => setResetOpen(true)} className="btn-danger mt-3"><RotateCcw size={16} /> Reset Demo Data</button>
        </div>
      </div>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={handleReset}
        title="Reset all demo data?"
        description="This will erase all changes made during this session and restore the original seeded demo data for every role."
        confirmLabel="Reset Data"
        danger
      />
    </DashboardLayout>
  )
}
