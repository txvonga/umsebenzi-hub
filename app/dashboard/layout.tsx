import { ReactNode } from 'react'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { sql } from '@/lib/db'
import Link from 'next/link'
import { Icon } from '@/components/icons'

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  const profiles = await sql`SELECT role FROM profiles WHERE id = ${session.user.id}`
  const role = profiles[0]?.role || 'freelancer'

  const unreadCountRes = await sql`
    SELECT COUNT(*)::int as count FROM messages 
    WHERE receiver_id = ${session.user.id} AND read = false
  `
  const unreadCount = Number(unreadCountRes[0]?.count || 0)

  const links = [
    { href: '/dashboard', label: 'Overview', icon: 'grid', badge: 0 },
    { href: '/dashboard/messages', label: 'Messages', icon: 'message-square', badge: unreadCount },
    { href: '/dashboard/saved', label: 'Saved Items', icon: 'star', badge: 0 },
    ...(role === 'client'
      ? [
          { href: '/dashboard/jobs', label: 'My Jobs', icon: 'briefcase', badge: 0 },
          { href: '/dashboard/jobs/new', label: 'Post a Job', icon: 'sparkles', badge: 0 },
        ]
      : [
          { href: '/dashboard/proposals', label: 'Proposals', icon: 'book-open', badge: 0 },
          { href: '/dashboard/portfolio', label: 'Portfolio', icon: 'palette', badge: 0 },
        ]
    ),
    { href: '/dashboard/profile', label: 'Profile Settings', icon: 'user-check', badge: 0 },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 md:flex-row">
        
        {/* Sidebar */}
        <aside className="w-full shrink-0 md:w-64">
          <div className="glass-strong sticky top-24 rounded-3xl p-4 shadow-glass">
            <nav className="flex flex-row overflow-x-auto gap-1 md:flex-col md:overflow-visible">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex shrink-0 items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-100/50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
                >
                  <div className="flex items-center gap-3">
                    <Icon name={link.icon as any} size={18} className="text-gray-400" />
                    {link.label}
                  </div>
                  {link.badge > 0 && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-white shadow-sm">
                      {link.badge > 9 ? '9+' : link.badge}
                    </span>
                  )}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 pb-24">
          {children}
        </main>
      </div>
    </div>
  )
}
