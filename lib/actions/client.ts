'use server'

import { sql } from '@/lib/db'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { normaliseZimPhone } from '@/lib/phone'

export async function updateClientProfile(formData: FormData) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')

  const rows = await sql`SELECT role FROM profiles WHERE id = ${session.user.id}`
  const role = rows[0]?.role
  if (role !== 'client' && role !== 'admin') {
    throw new Error('Only client accounts can use this form.')
  }

  const full_name = ((formData.get('full_name') as string) || '').trim()
  const avatar_url = ((formData.get('avatar_url') as string) || '').trim() || null
  const city = ((formData.get('city') as string) || '').trim() || null

  if (!full_name) throw new Error('Full name is required.')

  if (formData.has('whatsapp_number')) {
    const whatsapp_raw = (formData.get('whatsapp_number') as string) || ''
    const whatsapp_number = whatsapp_raw ? normaliseZimPhone(whatsapp_raw) : null
    await sql`
      UPDATE profiles
      SET full_name = ${full_name},
          whatsapp_number = ${whatsapp_number},
          avatar_url = ${avatar_url},
          city = ${city}
      WHERE id = ${session.user.id}
    `
  } else {
    await sql`
      UPDATE profiles
      SET full_name = ${full_name},
          avatar_url = ${avatar_url},
          city = ${city}
      WHERE id = ${session.user.id}
    `
  }

  revalidatePath('/dashboard')
  revalidatePath('/dashboard/profile')
  revalidatePath(`/clients/${session.user.id}`)
}
