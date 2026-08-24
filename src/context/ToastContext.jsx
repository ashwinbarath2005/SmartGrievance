import { createContext, useContext, useCallback, useState } from 'react'
import { CheckCircle2, XCircle, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

let idCounter = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toast = useCallback((message, type = 'success') => {
    const id = ++idCounter
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => dismiss(id), 3800)
  }, [dismiss])

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2 sm:bottom-6 sm:right-6">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={() => dismiss(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

function ToastItem({ toast, onDismiss }) {
  const styles = {
    success: { icon: CheckCircle2, iconClass: 'text-emerald-500', bar: 'bg-emerald-500' },
    error: { icon: XCircle, iconClass: 'text-rose-500', bar: 'bg-rose-500' },
    info: { icon: Info, iconClass: 'text-brand-500', bar: 'bg-brand-500' },
  }
  const s = styles[toast.type] || styles.info
  const Icon = s.icon
  return (
    <div className="animate-slide-in-right card relative flex items-start gap-3 overflow-hidden py-3 pl-4 pr-9 shadow-card">
      <span className={`absolute inset-y-0 left-0 w-1 ${s.bar}`} />
      <Icon size={18} className={`mt-0.5 shrink-0 ${s.iconClass}`} />
      <p className="text-sm font-medium text-ink-700 dark:text-ink-100">{toast.message}</p>
      <button onClick={onDismiss} aria-label="Dismiss notification" className="absolute right-2 top-2 rounded p-1 text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800">
        <X size={14} />
      </button>
    </div>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
