import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { sql } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) return NextResponse.json({ count: 0 })

  const result = await sql`
    SELECT COUNT(*)::int as count FROM messages 
    WHERE receiver_id = ${session.user.id} AND read = false
  `
  
  return NextResponse.json({ count: Number(result[0]?.count || 0) })
}
