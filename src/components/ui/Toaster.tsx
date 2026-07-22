import { AnimatePresence, motion } from 'framer-motion'
import { X, CheckCircle2, AlertCircle, AlertTriangle, Info } from 'lucide-react'
import { useToastStore } from '@/store/toastStore'
import { cn } from '@/lib/utils'

const variantStyles = {
  default: 'bg-white border-gray-200 text-gray-900',
  success: 'bg-white border-[#14532d]/20 text-gray-900',
  error: 'bg-white border-red-200 text-gray-900',
  warning: 'bg-white border-amber-200 text-gray-900',
}

const variantIcons = {
  default: <Info size={16} className="text-gray-500 shrink-0 mt-0.5" />,
  success: <CheckCircle2 size={16} className="text-[#14532d] shrink-0 mt-0.5" />,
  error: <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />,
  warning: <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />,
}

export function Toaster() {
  const { toasts, removeToast } = useToastStore()

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none"
      aria-live="polite"
      aria-label="Notifications"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.95 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className={cn(
              'pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-xl border card-shadow',
              'max-w-sm min-w-[280px]',
              variantStyles[toast.variant ?? 'default']
            )}
          >
            {variantIcons[toast.variant ?? 'default']}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium leading-tight">{toast.title}</p>
              {toast.description && (
                <p className="text-xs text-gray-500 mt-0.5 leading-snug">{toast.description}</p>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="shrink-0 text-gray-400 hover:text-gray-600 transition-colors mt-0.5"
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
