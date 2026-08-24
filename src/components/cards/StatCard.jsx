export default function StatCard({ icon: Icon, label, value, tone = 'brand', suffix }) {
  const tones = {
    brand: 'bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-300',
    emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-300',
    rose: 'bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-300',
    sky: 'bg-sky-50 text-sky-600 dark:bg-sky-900/30 dark:text-sky-300',
    ink: 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300',
  }
  return (
    <div className="card animate-slide-up p-4 sm:p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-ink-400">{label}</p>
          <p className="mt-1.5 font-display text-2xl font-bold text-ink-900 dark:text-white">
            {value}
            {suffix && <span className="ml-1 text-sm font-medium text-ink-400">{suffix}</span>}
          </p>
        </div>
        {Icon && (
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${tones[tone]}`}>
            <Icon size={19} />
          </div>
        )}
      </div>
    </div>
  )
}
