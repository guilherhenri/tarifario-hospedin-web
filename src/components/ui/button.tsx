import { Slot } from '@radix-ui/react-slot'
import cn from 'classnames'
import { LoaderCircle } from 'lucide-react'
import * as React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'

export const buttonVariants = tv({
  base: `
    inline-flex items-center justify-center rounded-md cursor-pointer gap-2
    transition-all disabled:pointer-events-none shrink-0 outline-none 
    focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] 
    aria-invalid:ring-destructive/20 aria-invalid:border-destructive
  `,
  variants: {
    variant: {
      default: `
        bg-primary text-primary-foreground hover:bg-primary/90
        text-base font-semibold
      `,
      outline: `
        text-sm font-medium
        border border-input bg-background shadow-xs 
        hover:bg-accent hover:text-accent-foreground
      `,
      ghost: 'hover:bg-accent hover:text-accent-foreground',
    },
    size: {
      default: 'h-10 px-4 py-2',
      md: 'h-9 px-4 py-2',
      icon: 'size-9',
    },
    disabled: {
      true: 'opacity-50 pointer-events-none',
    },
    handling: {
      true: 'pointer-events-none',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
    disabled: false,
    handling: false,
  },
})

export function Button({
  className,
  variant,
  size,
  asChild = false,
  handling,
  disabled,
  children,
  ...props
}: Omit<React.ComponentProps<'button'>, 'size' | 'disabled'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    handling?: boolean
  }) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className, disabled }))}
      {...props}
    >
      {children}
      {handling && (
        <LoaderCircle className="text-primary-foreground size-4 animate-spin" />
      )}
    </Comp>
  )
}
