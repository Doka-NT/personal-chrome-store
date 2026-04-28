import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '../../lib/utils'

const badgeVariants = cva(
  'inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium',
  {
    variants: {
      variant: {
        default: 'bg-[var(--warning-soft)] text-[var(--warning)]',
        outline: 'border border-[var(--line)] bg-white text-[var(--ink-soft)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

type BadgeProps = ComponentPropsWithoutRef<'span'> & VariantProps<typeof badgeVariants>

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />
}

export { Badge }
