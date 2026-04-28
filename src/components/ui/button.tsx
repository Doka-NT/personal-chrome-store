import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  'inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-[var(--ink)] text-white shadow-sm hover:bg-[var(--ink-soft)] hover:shadow-md',
        secondary:
          'border border-[var(--line)] bg-white text-[var(--ink)] shadow-sm hover:border-[var(--line-strong)] hover:bg-[var(--soft)]',
        ghost: 'text-[var(--ink-soft)] hover:bg-white hover:text-[var(--ink)]',
      },
      size: {
        default: 'h-10 px-4',
        sm: 'h-9 px-3',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
)

type ButtonProps = ComponentPropsWithoutRef<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Component = asChild ? Slot : 'button'
  const resolvedVariant = variant ?? 'primary'

  return (
    <Component
      data-button-variant={resolvedVariant}
      className={cn(buttonVariants({ variant: resolvedVariant, size, className }))}
      {...props}
    />
  )
}

export { Button }
