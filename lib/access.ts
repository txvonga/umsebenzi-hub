import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { sql } from '@/lib/db'

export type Viewer = {
  userId: string
  role: string
} | null

export async function getViewer(): Promise<Viewer> {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) return null

  const rows = await sql`SELECT role FROM profiles WHERE id = ${session.user.id}`
  const role = (rows[0]?.role as string | undefined) ?? 'freelancer'

  return { userId: session.user.id, role }
}

export async function requireClientAccess(nextPath?: string) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) {
    const dest = nextPath
      ? `/login?redirect=${encodeURIComponent(nextPath)}`
      : '/login'
    redirect(dest)
  }

  const rows = await sql`SELECT role FROM profiles WHERE id = ${session.user.id}`
  const role = (rows[0]?.role as string | undefined) ?? 'freelancer'

  if (role !== 'client' && role !== 'admin') {
    redirect('/dashboard')
  }

  return { userId: session.user.id, role }
}

export async function requireFreelancerAccount(nextPath?: string) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) {
    const dest = nextPath
      ? `/login?redirect=${encodeURIComponent(nextPath)}`
      : '/login'
    redirect(dest)
  }

  const rows = await sql`SELECT role FROM profiles WHERE id = ${session.user.id}`
  const role = (rows[0]?.role as string | undefined) ?? 'freelancer'

  if (role !== 'freelancer') {
    redirect('/dashboard')
  }

  return { userId: session.user.id, role }
}
