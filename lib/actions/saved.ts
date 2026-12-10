'use server'

import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { sql } from '@/lib/db'
import { revalidatePath } from 'next/cache'

export async function toggleSaveItem(itemType: 'job' | 'freelancer', itemId: string, reason?: string) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')

  const existing = await sql`
    SELECT id FROM saved_items 
    WHERE user_id = ${session.user.id} AND item_type = ${itemType} AND item_id = ${itemId}
  `

  if (existing.length > 0) {
    await sql`
      DELETE FROM saved_items 
      WHERE user_id = ${session.user.id} AND item_type = ${itemType} AND item_id = ${itemId}
    `
    revalidatePath('/dashboard/saved')
    return { saved: false }
  } else {
    await sql`
      INSERT INTO saved_items (user_id, item_type, item_id, reason)
      VALUES (${session.user.id}, ${itemType}, ${itemId}, ${reason || null})
    `
    revalidatePath('/dashboard/saved')
    return { saved: true }
  }
}
