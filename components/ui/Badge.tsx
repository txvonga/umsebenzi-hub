import clsx from 'clsx'
import type { ComponentPropsWithoutRef } from 'react'

type BadgeProps = ComponentPropsWithoutRef<'span'>

export function Badge({ className, ...props }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 border-2 border-black/15 bg-white/70 px-3 py-1',
        'font-typewriter text-[11px] uppercase tracking-[0.12em] font-bold text-black/80',
        'dark:border-white/15 dark:bg-white/[0.06] dark:text-white',
        className
      )}
      {...props}
    />
  )
}

export default Badge
