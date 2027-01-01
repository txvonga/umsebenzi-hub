import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { sql } from '@/lib/db'

export type Viewer = {
  userId: string
  role: string
} | null

/**
 * Returns the current viewer (userId + role) or null if not logged in.
 * Role is read from `profiles.role` — the same source of truth used by
 * /dashboard/jobs/new and other pages.
 */
export async function getViewer(): Promise<Viewer> {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) return null

  const rows = await sql`SELECT role FROM profiles WHERE id = ${session.user.id}`
  const role = (rows[0]?.role as string | undefined) ?? 'freelancer'

  return { userId: session.user.id, role }
}

/**
 * Gate: allow only clients (and admins).
 * - Not logged in → redirect to /login with a next param so the user
 *   lands back on the gated page after signing in.
 * - Freelancer → redirect to /dashboard.
 * - Client or admin → proceed.
 */
export async function requireClientAccess(nextPath?: string) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) {
    const dest = nextPath ? `/login?next=${encodeURIComponent(nextPath)}` : '/login'
    redirect(dest)
  }

  const rows = await sql`SELECT role FROM profiles WHERE id = ${session.user.id}`
  const role = (rows[0]?.role as string | undefined) ?? 'freelancer'

  if (role !== 'client' && role !== 'admin') {
    redirect('/dashboard')
  }

  return { userId: session.user.id, role }
}

/**
 * Gate: require a logged-in freelancer account.
 * - Not logged in → redirect to /login with next param.
 * - Client or admin → redirect to /dashboard.
 * - Freelancer → proceed.
 */
export async function requireFreelancerAccount(nextPath?: string) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) {
    const dest = nextPath ? `/login?next=${encodeURIComponent(nextPath)}` : '/login'
    redirect(dest)
  }

  const rows = await sql`SELECT role FROM profiles WHERE id = ${session.user.id}`
  const role = (rows[0]?.role as string | undefined) ?? 'freelancer'

  if (role !== 'freelancer') {
    redirect('/dashboard')
  }

  return { userId: session.user.id, role }
}
