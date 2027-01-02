import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { sql } from '@/lib/db'

export async function GET() {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) return NextResponse.json({ count: 0 })

  const rows = await sql`
    SELECT count(*)::int AS count FROM notifications
    WHERE user_id = ${session.user.id} AND read = false
  `
  return NextResponse.json({ count: Number(rows[0]?.count ?? 0) })
}
