import clsx from 'clsx'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

type Tone =
  | 'neutral'
  | 'brand'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | (string & {})

type BadgeProps = ComponentPropsWithoutRef<'span'> & {
  tone?: Tone
  children?: ReactNode
}

const toneStyles: Record<string, string> = {
  neutral:
    'border-black/15 bg-white/70 text-black/80 dark:border-white/15 dark:bg-white/[0.06] dark:text-white',
  brand:
    'border-brand/30 bg-brand/10 text-brand dark:border-brand/40 dark:bg-brand/20 dark:text-brand',
  success:
    'border-emerald-500/30 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-300',
  warning:
    'border-amber-500/30 bg-amber-50 text-amber-700 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-300',
  danger:
    'border-red-500/30 bg-red-50 text-red-700 dark:border-red-400/30 dark:bg-red-500/10 dark:text-red-300',
  info:
    'border-blue-500/30 bg-blue-50 text-blue-700 dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-300',
}

export function Badge({
  tone = 'neutral',
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 border-2 px-3 py-1',
        'font-typewriter text-[11px] uppercase tracking-[0.12em] font-bold',
        toneStyles[tone] ?? toneStyles.neutral,
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

export default Badge
