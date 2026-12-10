'use client'

// components/SortSelect.tsx
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { Icon } from './icons'

export function SortSelect({ options }: { options: { value: string; label: string }[] }) {
  const router = useRouter()
  const pathname = usePathname()
  const sp = useSearchParams()

  function onChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = new URLSearchParams(sp.toString())
    next.set('sort', e.target.value)
    next.delete('page')
    router.push(`${pathname}?${next.toString()}`, { scroll: false })
  }

  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">Sort by</span>
      <Icon name="grid" size={15} className="pointer-events-none absolute left-3 text-gray-400" />
      <select
        value={sp.get('sort') ?? options[0].value}
        onChange={onChange}
        className="glass-input h-11 cursor-pointer appearance-none rounded-xl pl-9 pr-9 text-sm font-medium text-gray-900 outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 dark:text-white dark:focus-visible:ring-offset-[#08080A]"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Icon name="arrow-right" size={14} className="pointer-events-none absolute right-3 rotate-90 text-gray-400" />
    </label>
  )
}
