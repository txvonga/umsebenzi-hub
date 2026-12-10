'use server'

import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { sql } from '@/lib/db'
import { revalidatePath } from 'next/cache'

export async function sendMessage(receiverId: string, content: string) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')
  if (session.user.id === receiverId) throw new Error('Cannot message yourself')
  if (!content.trim()) throw new Error('Message cannot be empty')

  await sql`
    INSERT INTO messages (sender_id, receiver_id, content)
    VALUES (${session.user.id}, ${receiverId}, ${content.trim()})
  `
  
  revalidatePath('/dashboard/messages')
  revalidatePath(`/dashboard/messages/${receiverId}`)
}

export async function getConversations(userId: string, page: number = 1, limit: number = 15) {
  const offset = (page - 1) * limit
  
  const rows = await sql`
    SELECT DISTINCT ON (other_user.id)
      other_user.id as user_id,
      p.full_name,
      p.avatar_url,
      m.content as last_message,
      m.created_at as last_message_at
    FROM messages m
    JOIN profiles p ON p.id = CASE WHEN m.sender_id = ${userId} THEN m.receiver_id ELSE m.sender_id END
    JOIN profiles other_user ON other_user.id = p.id
    WHERE m.sender_id = ${userId} OR m.receiver_id = ${userId}
    ORDER BY other_user.id, m.created_at DESC
    LIMIT ${limit + 1} OFFSET ${offset}
  `

  const hasMore = rows.length > limit
  const items = hasMore ? rows.slice(0, limit) : rows

  return { items, hasMore }
}

export async function getMessages(otherUserId: string) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')

  const rows = await sql`
    SELECT m.*, p.full_name as sender_name
    FROM messages m
    JOIN profiles p ON m.sender_id = p.id
    WHERE (m.sender_id = ${session.user.id} AND m.receiver_id = ${otherUserId})
       OR (m.sender_id = ${otherUserId} AND m.receiver_id = ${session.user.id})
    ORDER BY m.created_at ASC
  `
  return rows
}

export async function markMessagesAsRead(senderId: string) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')

  await sql`
    UPDATE messages
    SET read = true
    WHERE receiver_id = ${session.user.id} 
      AND sender_id = ${senderId} 
      AND read = false
  `
  
  revalidatePath('/dashboard/messages')
}
