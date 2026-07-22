import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'rect' | 'circle'
}

export function Skeleton({ className, variant = 'rect', ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse bg-[#ede8df]',
        variant === 'circle' && 'rounded-full',
        variant === 'text' && 'rounded-md h-4',
        variant === 'rect' && 'rounded-xl',
        className
      )}
      {...props}
    />
  )
}

export function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-[#ede8df] p-6 card-shadow">
      <div className="flex items-center gap-3 mb-4">
        <Skeleton variant="circle" className="w-10 h-10" />
        <div className="flex-1">
          <Skeleton variant="text" className="w-32 mb-2" />
          <Skeleton variant="text" className="w-20 h-3" />
        </div>
      </div>
      <Skeleton className="w-full h-24 mb-3" />
      <Skeleton variant="text" className="w-3/4 mb-2" />
      <Skeleton variant="text" className="w-1/2 h-3" />
    </div>
  )
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 py-3 px-4 bg-white rounded-xl border border-[#ede8df]">
          <Skeleton variant="circle" className="w-8 h-8 shrink-0" />
          <Skeleton variant="text" className="w-40" />
          <Skeleton variant="text" className="w-24 ml-auto" />
          <Skeleton className="w-16 h-6 rounded-full" />
        </div>
      ))}
    </div>
  )
}

interface EmptyStateProps {
  icon: React.ReactNode
  title: string
  description: string
  action?: React.ReactNode
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-16 text-center"
    >
      <div className="w-14 h-14 rounded-2xl bg-[#f6f3ee] border border-[#ede8df] flex items-center justify-center mb-4 text-[#737373]">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-[#222222] mb-1">{title}</h3>
      <p className="text-sm text-[#737373] max-w-xs leading-relaxed">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </motion.div>
  )
}
