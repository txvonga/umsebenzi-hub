import Link from 'next/link'
import clsx from 'clsx'
import type { ComponentPropsWithoutRef } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'dark'
type Size = 'sm' | 'md' | 'lg'

const base = clsx(
  'inline-flex items-center justify-center gap-2 select-none whitespace-nowrap',
  'font-typewriter uppercase tracking-[0.08em] font-bold',
  'rounded-lg border',
  'transition-all duration-150 ease-out',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60',
  'focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-950',
  'disabled:cursor-not-allowed disabled:opacity-50'
)

const variants: Record<Variant, string> = {
  primary: clsx(
    'bg-[#E53E3E] text-white border-[#9B2C2C]/70',
    'shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_2px_0_#9B2C2C,0_6px_14px_-4px_rgba(229,62,62,0.4)]',
    'hover:bg-[#DC3535] hover:-translate-y-[1px]',
    'hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_3px_0_#9B2C2C,0_8px_18px_-4px_rgba(229,62,62,0.48)]',
    'active:translate-y-[2px] active:bg-[#C53030]',
    'active:shadow-[inset_0_1px_0_rgba(0,0,0,0.15),0_0px_0_#9B2C2C]',
    'dark:bg-[#E53E3E] dark:text-white dark:border-[#7F1D1D]',
    'dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_2px_0_#7F1D1D,0_8px_16px_-6px_rgba(229,62,62,0.45)]'
  ),
  secondary: clsx(
    'bg-white/90 text-neutral-900 border-black/15',
    'shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_0_rgba(0,0,0,0.14),0_4px_10px_-4px_rgba(0,0,0,0.08)]',
    'hover:bg-white hover:border-brand/40 hover:text-brand hover:-translate-y-[1px]',
    'hover:shadow-[inset_0_1px_0_rgba(255,255,255,1),0_3px_0_rgba(229,62,62,0.35),0_6px_14px_-4px_rgba(229,62,62,0.15)]',
    'active:translate-y-[1px] active:shadow-none',
    'dark:bg-white/[0.06] dark:text-white dark:border-white/15',
    'dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_2px_0_rgba(255,255,255,0.12)]',
    'dark:hover:bg-white/[0.1] dark:hover:border-white/30 dark:hover:text-white'
  ),
  ghost: clsx(
    'bg-transparent text-neutral-700 dark:text-neutral-200 border-transparent shadow-none',
    'hover:bg-black/[0.05] hover:border-black/10 hover:text-neutral-900',
    'dark:hover:bg-white/[0.07] dark:hover:border-white/15 dark:hover:text-white',
    'active:translate-y-[1px]'
  ),
  dark: clsx(
    'bg-neutral-900 text-white border-black',
    'shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_2px_0_#000,0_6px_14px_-4px_rgba(0,0,0,0.35)]',
    'hover:bg-neutral-800 hover:-translate-y-[1px]',
    'hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_3px_0_#000,0_8px_18px_-4px_rgba(0,0,0,0.4)]',
    'active:translate-y-[2px] active:shadow-none',
    'dark:bg-black dark:text-white dark:border-white/20',
    'dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_2px_0_rgba(255,255,255,0.25)]'
  ),
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-[11px]',
  md: 'h-10 px-4 text-xs',
  lg: 'h-12 px-6 text-sm',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ComponentPropsWithoutRef<'button'> & { variant?: Variant; size?: Size }) {
  return (
    <button
      className={clsx(base, variants[variant], sizes[size], className)}
      {...props}
    />
  )
}

export function LinkButton({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ComponentPropsWithoutRef<typeof Link> & { variant?: Variant; size?: Size }) {
  return (
    <Link
      className={clsx(base, variants[variant], sizes[size], className)}
      {...props}
    />
  )
}

export default Button
