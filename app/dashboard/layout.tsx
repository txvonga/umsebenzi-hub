import { ReactNode } from 'react'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { sql } from '@/lib/db'
import { DashboardNav } from '@/components/dashboard/DashboardNav'
import type { IconName } from '@/types'

type NavLink = {
  href: string
  label: string
  icon: IconName
  badge: number
}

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

  // Clients never see the freelancer profile editor link. A client hitting
  // /dashboard/profile would be forced to fill freelancer-only fields and
  // create a freelancer_profiles row. A dedicated client profile editor is
  // the proper follow-up.
  const links: NavLink[] = [
    { href: '/dashboard', label: 'Overview', icon: 'grid', badge: 0 },
    { href: '/dashboard/messages', label: 'Messages', icon: 'message-square', badge: unreadCount },
    { href: '/dashboard/saved', label: 'Saved items', icon: 'star', badge: 0 },
    ...(role === 'client'
      ? [
          { href: '/dashboard/jobs', label: 'My jobs', icon: 'briefcase' as IconName, badge: 0 },
          { href: '/dashboard/jobs/new', label: 'Post a job', icon: 'sparkles' as IconName, badge: 0 },
        ]
      : [
          { href: '/dashboard/proposals', label: 'Proposals', icon: 'book-open' as IconName, badge: 0 },
          { href: '/dashboard/portfolio', label: 'Portfolio', icon: 'palette' as IconName, badge: 0 },
          { href: '/dashboard/profile', label: 'Profile settings', icon: 'user-check' as IconName, badge: 0 },
        ]),
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 md:flex-row">
        {/* Sidebar */}
        <aside className="w-full shrink-0 md:w-64">
          <div className="glass-strong sticky top-24 rounded-3xl p-4 shadow-glass">
            <DashboardNav links={links} />
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1 pb-24">{children}</main>
      </div>
    </div>
  )
}
