import { Link } from 'react-router-dom'
import { ShieldAlert } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'

const ROLE_HOME = { student: '/student/dashboard', staff: '/staff/dashboard', hod: '/hod/dashboard', admin: '/admin/dashboard' }

export default function Unauthorized() {
  const { user } = useAuth()
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink-50 dark:bg-ink-950 px-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-500">
        <ShieldAlert size={26} />
      </div>
      <h1 className="font-display text-2xl font-bold text-ink-900 dark:text-white">You don't have access to this page</h1>
      <p className="max-w-sm text-sm text-ink-500 dark:text-ink-400">Your account role doesn't include permission to view this section of SmartGrievance.</p>
      <Link to={user ? ROLE_HOME[user.role] || '/' : '/login'} className="btn-primary">
        {user ? 'Back to my dashboard' : 'Back to login'}
      </Link>
    </div>
  )
}
