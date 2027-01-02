'use server'

import { sql } from '@/lib/db'

export type NotificationInput = {
  userId: string
  type: string
  title: string
  body?: string | null
  link?: string | null
}

/** Server-side only. Creates a notification. Never throws (logs on failure). */
export async function createNotification(input: NotificationInput) {
  try {
    await sql`
      INSERT INTO notifications (user_id, type, title, body, link)
      VALUES (
        ${input.userId},
        ${input.type},
        ${input.title.slice(0, 160)},
        ${input.body ?? null},
        ${input.link ?? null}
      )
    `
  } catch (err) {
    console.error('[notifications] failed to create:', err)
  }
}
