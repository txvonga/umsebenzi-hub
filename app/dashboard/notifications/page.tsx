import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { sql } from '@/lib/db'
import Link from 'next/link'
import { timeAgo } from '@/lib/format'
import { Icon } from '@/components/icons'

export default async function NotificationsPage() {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  const notifications = await sql`
    SELECT id, type, title, body, link, read, created_at
    FROM notifications
    WHERE user_id = ${session.user.id}
    ORDER BY created_at DESC
    LIMIT 100
  `

  // Mark as read when viewed
  if (notifications.some((n: any) => !n.read)) {
    await sql`
      UPDATE notifications SET read = true
      WHERE user_id = ${session.user.id} AND read = false
    `
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-gray-900 dark:text-white">Notifications</h1>
        <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
          Updates on your proposals and account.
        </p>
      </div>

      {notifications.length === 0 ? (
        <div className="glass-strong rounded-3xl p-12 text-center shadow-glass">
          <Icon name="check-badge" size={32} className="mx-auto mb-3 text-gray-300 dark:text-gray-600" />
          <p className="font-typewriter text-gray-500 dark:text-gray-400">
            No notifications yet.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {notifications.map((n: any) => (
            <li key={n.id} className="glass-strong rounded-2xl p-4 shadow-glass">
              <div className="flex items-start gap-3">
                <span
                  className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    n.type === 'proposal_accepted'
                      ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
                      : n.type === 'proposal_declined'
                      ? 'bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-400'
                      : 'bg-brand/10 text-brand'
                  }`}
                >
                  <Icon
                    name={n.type === 'proposal_accepted' ? 'check-badge' : 'message-square'}
                    size={16}
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-sm text-gray-900 dark:text-white">
                    {n.title}
                  </p>
                  {n.body && (
                    <p className="mt-1 font-typewriter text-sm text-gray-600 dark:text-gray-400">
                      {n.body}
                    </p>
                  )}
                  <div className="mt-2 flex items-center gap-3 font-typewriter text-xs text-gray-500 dark:text-gray-500">
                    <span>{timeAgo(n.created_at)}</span>
                    {n.link && (
                      <Link href={n.link} className="font-medium text-brand hover:underline">
                        Open →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
