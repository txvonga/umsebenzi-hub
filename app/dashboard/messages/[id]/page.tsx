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

  const otherUsers = await sql`SELECT id, full_name FROM profiles WHERE id = ${params.id}`
  const otherUser = otherUsers[0]
  if (!otherUser) notFound()

  await markMessagesAsRead(params.id)
  const messages = await getMessages(params.id)

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      <div className="mb-4 flex items-center gap-4">
        <Link href="/dashboard/messages" className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:text-gray-900 dark:bg-white/5 dark:hover:text-white">
          <Icon name="arrow-right" size={20} className="rotate-180" />
        </Link>
        <Avatar name={otherUser.full_name} src={null} size={40} />
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">{otherUser.full_name}</h1>
      </div>

      <ChatMessages messages={messages} currentUserId={session.user.id} />

      <div className="mt-4 shrink-0">
        <ChatInput receiverId={params.id} />
      </div>
    </div>
  )
}
