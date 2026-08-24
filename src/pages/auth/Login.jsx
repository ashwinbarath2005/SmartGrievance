import { useState } from 'react'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'
import { ShieldCheck, Eye, EyeOff, GraduationCap, Users, Building2, Settings2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { DEMO_ACCOUNTS } from '../../data/users.js'

const ROLE_HOME = { student: '/student/dashboard', staff: '/staff/dashboard', hod: '/hod/dashboard', admin: '/admin/dashboard' }

const DEMO_ICONS = { student: GraduationCap, staff: Users, hod: Building2, admin: Settings2 }

export default function Login() {
  const { login, isAuthenticated, user } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [forgotOpen, setForgotOpen] = useState(false)

  if (isAuthenticated) {
    const from = location.state?.from?.pathname
    return <Navigate to={from || ROLE_HOME[user.role] || '/'} replace />
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }
    const result = login(email, password)
    if (!result.ok) {
      setError(result.error)
      toast(result.error, 'error')
      return
    }
    toast(`Welcome back, ${result.user.name.split(' ')[0]}!`, 'success')
    navigate(ROLE_HOME[result.user.role] || '/')
  }

  function handleDemoLogin(acc) {
    const result = login(acc.email, acc.password)
    if (result.ok) {
      toast(`Signed in as ${acc.label.replace('Login as ', '')} (demo).`, 'success')
      navigate(ROLE_HOME[result.user.role] || '/')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-50 dark:bg-ink-950 px-4 py-10">
      <div className="w-full max-w-md animate-slide-up">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl2 bg-brand-600 text-white shadow-soft">
            <ShieldCheck size={24} />
          </div>
          <h1 className="mt-3 font-display text-xl font-bold text-ink-900 dark:text-white">SmartGrievance</h1>
          <p className="text-sm text-ink-500 dark:text-ink-400">Smart University College · Grievance Portal</p>
        </div>

        <div className="card p-6">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="label">Email</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                className="input"
              />
            </div>
            <div>
              <label htmlFor="password" className="label">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input pr-10"
                />
                <button type="button" onClick={() => setShowPassword((s) => !s)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && <p className="rounded-lg bg-rose-50 dark:bg-rose-900/20 px-3 py-2 text-xs font-medium text-rose-600 dark:text-rose-400">{error}</p>}

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-ink-600 dark:text-ink-300">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500" />
                Remember me
              </label>
              <button type="button" onClick={() => setForgotOpen((o) => !o)} className="font-medium text-brand-600 dark:text-brand-400 hover:underline">
                Forgot password?
              </button>
            </div>

            {forgotOpen && (
              <p className="rounded-lg bg-brand-50 dark:bg-brand-900/20 px-3 py-2 text-xs text-brand-700 dark:text-brand-300">
                Password resets are handled by the Admin Office. Email admin@college.edu with your student/employee ID to request a reset link.
              </p>
            )}

            <button type="submit" className="btn-primary w-full">Log in</button>
          </form>
        </div>

        <div className="card mt-4 p-5">
          <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wide text-ink-400">Demo login — no signup required</p>
          <div className="grid grid-cols-2 gap-2">
            {DEMO_ACCOUNTS.map((acc) => {
              const Icon = DEMO_ICONS[acc.role]
              return (
                <button key={acc.role} onClick={() => handleDemoLogin(acc)} className="btn-secondary flex-col !items-start gap-1 !py-3 text-left">
                  <Icon size={16} className="text-brand-600 dark:text-brand-400" />
                  <span className="text-xs">{acc.label}</span>
                </button>
              )
            })}
          </div>
          <p className="mt-3 text-center text-[11px] text-ink-400">Use these for a full walkthrough of every role during your presentation.</p>
        </div>
      </div>
    </div>
  )
}
