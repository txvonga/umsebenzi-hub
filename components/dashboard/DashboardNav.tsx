'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from '@/components/icons'

export function DashboardNav({ links }: { links: any[] }) {
  const pathname = usePathname()

  return (
    <nav className="flex flex-row gap-1 overflow-x-auto overscroll-x-contain lg:flex-col lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {links.map((link) => {
        const isActive =
          pathname === link.href ||
          (pathname.startsWith(link.href) && link.href !== '/dashboard')

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`flex shrink-0 items-center justify-between gap-3 rounded-xl px-4 py-3 font-typewriter text-sm font-medium transition-colors ${
              isActive
                ? 'bg-brand/10 text-brand dark:bg-brand/20 dark:text-brand'
                : 'text-gray-600 hover:bg-gray-100/50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Icon
                name={link.icon as any}
                size={18}
                className={isActive ? 'text-brand' : 'text-gray-400'}
              />
              <span className="whitespace-nowrap">{link.label}</span>
            </div>
            {link.badge > 0 && (
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                  isActive
                    ? 'bg-brand text-white'
                    : 'bg-gray-200 text-gray-700 dark:bg-white/10 dark:text-gray-300'
                }`}
              >
                {link.badge > 9 ? '9+' : link.badge}
              </span>
            )}
          </Link>
        )
      })}
    </nav>
  )
}
