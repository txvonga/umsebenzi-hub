import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect, notFound } from 'next/navigation'
import { getMessages, markMessagesAsRead } from '@/lib/actions/messages'
import { sql } from '@/lib/db'
import { Avatar } from '@/components/Avatar'
import { ChatInput } from './ChatInput'
import { ChatMessages } from './ChatMessages'
import Link from 'next/link'
import { Icon } from '@/components/icons'

export default async function ChatPage({ params }: { params: { id: string } }) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  const otherUsers = await sql`SELECT id, full_name, avatar_url FROM profiles WHERE id = ${params.id}`
  const otherUser = otherUsers[0]
  if (!otherUser) notFound()

  await markMessagesAsRead(params.id)
  const messages = await getMessages(params.id)

  return (
    <div className="flex min-h-0 flex-col h-[calc(100vh-16rem)] supports-[height:100dvh]:h-[calc(100dvh-16rem)] lg:h-[calc(100vh-8rem)] lg:supports-[height:100dvh]:h-[calc(100dvh-8rem)]">
      <div className="mb-3 flex shrink-0 items-center gap-3 sm:mb-4 sm:gap-4">
        <Link
          href="/dashboard/messages"
          aria-label="Back to messages"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:text-gray-900 dark:bg-white/5 dark:hover:text-white"
        >
          <Icon name="arrow-right" size={20} className="rotate-180" />
        </Link>
        <Avatar name={otherUser.full_name} src={otherUser.avatar_url ?? null} size={40} />
        <h1 className="truncate font-display text-lg text-gray-900 dark:text-white sm:text-xl">
          {otherUser.full_name}
        </h1>
      </div>

      <ChatMessages messages={messages} currentUserId={session.user.id} />

      <div
        className="mt-3 shrink-0 sm:mt-4"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <ChatInput receiverId={params.id} />
      </div>
    </div>
  )
}
