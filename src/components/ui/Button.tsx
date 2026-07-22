import { forwardRef } from 'react'
import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'
import { Loader2 } from 'lucide-react'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532d] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none',
  {
    variants: {
      variant: {
        primary: 'bg-[#14532d] text-white hover:bg-[#166534] active:scale-[0.98]',
        secondary: 'bg-[#f6f3ee] text-[#222222] border border-[#ddd5c8] hover:bg-[#ede8df] active:scale-[0.98]',
        outline: 'border border-[#ddd5c8] bg-white text-[#222222] hover:bg-[#f6f3ee] active:scale-[0.98]',
        ghost: 'text-[#222222] hover:bg-[#f6f3ee] active:scale-[0.98]',
        destructive: 'bg-red-600 text-white hover:bg-red-700 active:scale-[0.98]',
        orange: 'bg-[#c65d07] text-white hover:bg-[#ea6c0a] active:scale-[0.98]',
        dark: 'bg-[#222222] text-white hover:bg-[#141414] active:scale-[0.98]',
      },
      size: {
        xs: 'h-7 px-3 text-xs rounded-lg',
        sm: 'h-8 px-3.5 text-sm rounded-lg',
        md: 'h-10 px-5 text-sm',
        lg: 'h-11 px-6 text-base',
        xl: 'h-12 px-8 text-base',
        icon: 'h-9 w-9',
        'icon-sm': 'h-7 w-7',
        'icon-lg': 'h-11 w-11',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, leftIcon, rightIcon, children, disabled, ...props }, ref) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {loading ? (
        <Loader2 size={16} className="animate-spin" />
      ) : leftIcon ? (
        leftIcon
      ) : null}
      {children}
      {!loading && rightIcon}
    </button>
  )
)
Button.displayName = 'Button'
