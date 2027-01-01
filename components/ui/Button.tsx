import Link from 'next/link'
import clsx from 'clsx'
import type { ComponentPropsWithoutRef } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'dark'
type Size = 'sm' | 'md' | 'lg'

const base = clsx(
  'inline-flex min-h-[44px] items-center justify-center gap-2',
  'font-typewriter uppercase tracking-[0.08em] font-bold',
  'border-2 rounded-none select-none',
  'transition-all duration-150 ease-out',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
  'focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-950',
  'disabled:cursor-not-allowed disabled:opacity-50'
)

const variants: Record<Variant, string> = {
  primary: clsx(
    'bg-brand text-white border-black',
    'shadow-[4px_4px_0_0_#000]',
    'hover:shadow-[6px_6px_0_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5',
    'active:shadow-[2px_2px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5',
    'dark:border-white dark:shadow-[4px_4px_0_0_#fff] dark:hover:shadow-[6px_6px_0_0_#fff] dark:active:shadow-[2px_2px_0_0_#fff]'
  ),
  secondary: clsx(
    'bg-white text-black border-black',
    'shadow-[4px_4px_0_0_#000]',
    'hover:shadow-[6px_6px_0_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5',
    'active:shadow-[2px_2px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5',
    'dark:bg-neutral-900 dark:text-white dark:border-white',
    'dark:shadow-[4px_4px_0_0_#fff] dark:hover:shadow-[6px_6px_0_0_#fff] dark:active:shadow-[2px_2px_0_0_#fff]'
  ),
  ghost: clsx(
    'bg-transparent text-black border-transparent shadow-none',
    'hover:border-black hover:shadow-[4px_4px_0_0_#000]',
    'hover:-translate-x-0.5 hover:-translate-y-0.5',
    'active:shadow-[2px_2px_0_0_#000] active:translate-x-0.5 active:translate-y-0.5',
    'dark:text-white dark:hover:border-white dark:hover:shadow-[4px_4px_0_0_#fff]',
    'dark:active:shadow-[2px_2px_0_0_#fff]'
  ),
  dark: clsx(
    'bg-black text-white border-black',
    'shadow-[4px_4px_0_0_#E53E3E]',
    'hover:shadow-[6px_6px_0_0_#E53E3E] hover:-translate-x-0.5 hover:-translate-y-0.5',
    'active:shadow-[2px_2px_0_0_#E53E3E] active:translate-x-0.5 active:translate-y-0.5',
    'dark:border-white dark:shadow-[4px_4px_0_0_#E53E3E] dark:hover:shadow-[6px_6px_0_0_#E53E3E]'
  ),
}

const sizes: Record<Size, string> = {
  sm: 'px-3 py-2 text-xs',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: Variant
  size?: Size
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(base, variants[variant], sizes[size], className)}
      {...props}
    />
  )
}

type LinkButtonProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: Variant
  size?: Size
}

export function LinkButton({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={clsx(base, variants[variant], sizes[size], className)}
      {...props}
    />
  )
}

export default Button
