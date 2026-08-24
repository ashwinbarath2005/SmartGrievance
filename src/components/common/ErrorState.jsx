import { AlertTriangle } from 'lucide-react'

export default function ErrorState({ title = 'Something went wrong', description = 'Please try again, or contact the admin office if the problem continues.' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl2 border border-dashed border-rose-200 dark:border-rose-900 bg-rose-50/50 dark:bg-rose-950/20 px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 dark:bg-rose-900/40 text-rose-500">
        <AlertTriangle size={22} />
      </div>
      <div>
        <p className="font-display font-semibold text-ink-800 dark:text-ink-100">{title}</p>
        <p className="mt-1 max-w-sm text-sm text-ink-500 dark:text-ink-400">{description}</p>
      </div>
    </div>
  )
}
