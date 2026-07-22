import { forwardRef } from 'react'
import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-[#f6f3ee] text-[#222222] border border-[#ddd5c8]',
        emerald: 'bg-[#dcfce7] text-[#14532d] border border-[#14532d]/20',
        orange: 'bg-[#fef3e2] text-[#c65d07] border border-[#c65d07]/20',
        red: 'bg-red-50 text-red-700 border border-red-200',
        amber: 'bg-amber-50 text-amber-700 border border-amber-200',
        blue: 'bg-blue-50 text-blue-700 border border-blue-200',
        purple: 'bg-purple-50 text-purple-700 border border-purple-200',
        dark: 'bg-[#222222] text-white border border-[#222222]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
  dot?: boolean
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, dot, children, ...props }, ref) => (
    <span ref={ref} className={cn(badgeVariants({ variant }), className)} {...props}>
      {dot && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full',
            variant === 'emerald' && 'bg-[#14532d]',
            variant === 'orange' && 'bg-[#c65d07]',
            variant === 'red' && 'bg-red-600',
            variant === 'amber' && 'bg-amber-600',
            variant === 'blue' && 'bg-blue-600',
            variant === 'purple' && 'bg-purple-600',
            (!variant || variant === 'default') && 'bg-[#737373]',
          )}
        />
      )}
      {children}
    </span>
  )
)
Badge.displayName = 'Badge'
