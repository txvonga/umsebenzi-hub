import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getConversations } from '@/lib/actions/messages'
import { Avatar } from '@/components/Avatar'
import Link from 'next/link'
import { timeAgo } from '@/lib/format'

export default async function MessagesPage() {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  const conversations = await getConversations(session.user.id)

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Messages</h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Chat with clients and freelancers.</p>
      </div>

      <div className="glass-strong rounded-3xl p-6 shadow-glass">
        {conversations.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-12">No messages yet.</p>
        ) : (
          <div className="space-y-2">
            {conversations.map((c: any) => (
              <Link
                key={c.user_id}
                href={`/dashboard/messages/${c.user_id}`}
                className="flex items-center gap-4 rounded-xl p-4 transition hover:bg-gray-50 dark:hover:bg-white/5"
              >
                <Avatar name={c.full_name} src={null} size={48} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900 dark:text-white truncate">{c.full_name}</h3>
                    <span className="text-xs text-gray-400">{timeAgo(c.last_message_at)}</span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 truncate mt-1">{c.last_message}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
