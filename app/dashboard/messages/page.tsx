import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getConversations } from '@/lib/actions/messages'
import { Avatar } from '@/components/Avatar'
import Link from 'next/link'
import { timeAgo } from '@/lib/format'
import { Pagination } from '@/components/Pagination'

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: { page?: string }
}) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  const page = Number(searchParams.page) || 1
  const { items, hasMore } = await getConversations(session.user.id, page)
  const buildHref = (p: number) => `/dashboard/messages?page=${p}`

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl text-gray-900 dark:text-white">Messages</h1>
        <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
          Chat with clients and freelancers.
        </p>
      </div>

      <div className="glass-strong rounded-3xl p-4 shadow-glass sm:p-6">
        {items.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-typewriter text-gray-500 dark:text-gray-400">No messages yet.</p>
          </div>
        ) : (
          <div className="space-y-1 sm:space-y-2">
            {items.map((c: any) => (
              <Link
                key={c.user_id}
                href={`/dashboard/messages/${c.user_id}`}
                className="flex min-h-[64px] items-center gap-4 rounded-xl p-3 transition hover:bg-gray-50/80 sm:p-4 dark:hover:bg-white/5"
              >
                <Avatar name={c.full_name} src={c.avatar_url} size={48} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate font-display font-semibold text-gray-900 dark:text-white">
                      {c.full_name}
                    </h3>
                    <span className="shrink-0 font-typewriter text-xs text-gray-400">
                      {timeAgo(c.last_message_at)}
                    </span>
                  </div>
                  <p className="mt-1 truncate font-typewriter text-sm text-gray-500 dark:text-gray-400">
                    {c.last_message}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <Pagination page={page} hasMore={hasMore} buildHref={buildHref} />
    </div>
  )
}
