import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink-50 dark:bg-ink-950 px-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-300">
        <Compass size={26} />
      </div>
      <h1 className="font-display text-3xl font-bold text-ink-900 dark:text-white">404</h1>
      <p className="max-w-sm text-sm text-ink-500 dark:text-ink-400">We couldn't find the page you were looking for. It may have moved or the link may be incorrect.</p>
      <Link to="/" className="btn-primary">Back to home</Link>
    </div>
  )
}
