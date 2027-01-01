'use server'

import { sql } from '@/lib/db'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'

export async function addPortfolioItem(formData: FormData) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')

  const title = formData.get('title') as string
  const description = (formData.get('description') as string) || null
  const image_url = formData.get('image_url') as string
  const link = (formData.get('link') as string) || null
  const role = (formData.get('role') as string) || null
  const category = (formData.get('category') as string) || null
  const client_name = (formData.get('client_name') as string) || null
  const completedRaw = (formData.get('completed_at') as string) || ''
  const completed_at = completedRaw || null

  const profiles = await sql`SELECT id FROM freelancer_profiles WHERE user_id = ${session.user.id}`
  if (profiles.length === 0) throw new Error('Freelancer profile not found')
  const freelancer_id = profiles[0].id

  // Cap portfolio items at 12 per freelancer
  const countRows = await sql`SELECT count(*)::int AS n FROM portfolio_items WHERE freelancer_id = ${freelancer_id}`
  if (countRows[0].n >= 12) throw new Error('Portfolio is limited to 12 items. Remove one first.')

  await sql`
    INSERT INTO portfolio_items (
      freelancer_id, title, description, image_url, link,
      role, category, client_name, completed_at
    ) VALUES (
      ${freelancer_id}, ${title}, ${description}, ${image_url}, ${link},
      ${role}, ${category}, ${client_name}, ${completed_at}
    )
  `

  revalidatePath('/dashboard/portfolio')
  revalidatePath('/dashboard/profile')
}

export async function deletePortfolioItem(id: string) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')

  const items = await sql`
    SELECT p.id FROM portfolio_items p
    JOIN freelancer_profiles f ON p.freelancer_id = f.id
    WHERE p.id = ${id} AND f.user_id = ${session.user.id}
  `
  if (items.length === 0) throw new Error('Unauthorized')

  await sql`DELETE FROM portfolio_items WHERE id = ${id}`
  revalidatePath('/dashboard/portfolio')
  revalidatePath('/dashboard/profile')
}
