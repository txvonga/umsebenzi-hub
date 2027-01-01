'use server'

import { sql } from '@/lib/db'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { normaliseZimPhone } from '@/lib/phone'

function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '')
}

export async function updateFreelancerProfile(formData: FormData) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')

  const headline = formData.get('headline') as string
  const bio = formData.get('bio') as string
  const offerings = (formData.get('offerings') as string) || null
  const category_id = formData.get('category_id') as string
  const hourlyRateRaw = formData.get('hourly_rate') as string
  const monthlyRateRaw = formData.get('monthly_rate') as string
  const projectFromRaw = formData.get('project_from') as string
  const currency = formData.get('currency') as string
  const availability = formData.get('availability') as string
  const whatsapp_raw = formData.get('whatsapp_number') as string
  const skills_raw = formData.get('skills') as string
  const avatar_url = formData.get('avatar_url') as string
  const experience_level = formData.get('experience_level') as string
  const languages = formData.get('languages') as string
  const work_mode = (formData.get('work_mode') as string) || 'remote'
  const city = ((formData.get('city') as string) || '').trim() || null
  const certificationsRaw = formData.get('certifications') as string

  const hourly_rate = hourlyRateRaw ? parseFloat(hourlyRateRaw) : null
  const monthly_rate = monthlyRateRaw ? parseFloat(monthlyRateRaw) : null
  const project_from = projectFromRaw ? parseFloat(projectFromRaw) : null

  if (!hourly_rate && !monthly_rate && !project_from) {
    throw new Error('Add at least one rate: hourly, monthly, or project-from.')
  }

  let certifications: any[] = []
  if (certificationsRaw) {
    try {
      const parsed = JSON.parse(certificationsRaw)
      if (Array.isArray(parsed)) {
        certifications = parsed
          .filter((c) => c && typeof c.name === 'string' && c.name.trim())
          .map((c) => ({
            name: String(c.name).trim(),
            issuer: (c.issuer ?? '').toString().trim(),
            year: (c.year ?? '').toString().trim(),
            url: (c.url ?? '').toString().trim(),
          }))
      }
    } catch {
      certifications = []
    }
  }

  const whatsapp_number = whatsapp_raw ? normaliseZimPhone(whatsapp_raw) : null

  await sql`
    UPDATE profiles
    SET whatsapp_number = ${whatsapp_number}, avatar_url = ${avatar_url || null}
    WHERE id = ${session.user.id}
  `

  let freelancerProfileId: string
  const existingProfile = await sql`SELECT id FROM freelancer_profiles WHERE user_id = ${session.user.id}`

  if (existingProfile.length > 0) {
    freelancerProfileId = existingProfile[0].id
    await sql`
      UPDATE freelancer_profiles
      SET headline = ${headline},
          bio = ${bio},
          offerings = ${offerings},
          category_id = ${category_id},
          hourly_rate = ${hourly_rate},
          monthly_rate = ${monthly_rate},
          project_from = ${project_from},
          currency = ${currency}::currency_type,
          availability = ${availability}::availability_status,
          experience_level = ${experience_level}::experience_level,
          languages = ${languages},
          work_mode = ${work_mode}::work_mode,
          city = ${city},
          certifications = ${JSON.stringify(certifications)}::jsonb
      WHERE user_id = ${session.user.id}
    `
  } else {
    const baseSlug = slugify(session.user.name || 'freelancer')
    const uniqueSlug = `${baseSlug}-${Math.floor(Math.random() * 1000)}`

    const newProfile = await sql`
      INSERT INTO freelancer_profiles (
        user_id, slug, headline, bio, offerings, category_id,
        hourly_rate, monthly_rate, project_from, currency, availability, status,
        experience_level, languages, work_mode, city, certifications
      ) VALUES (
        ${session.user.id}, ${uniqueSlug}, ${headline}, ${bio}, ${offerings}, ${category_id},
        ${hourly_rate}, ${monthly_rate}, ${project_from}, ${currency}::currency_type,
        ${availability}::availability_status, 'pending',
        ${experience_level}::experience_level, ${languages},
        ${work_mode}::work_mode, ${city}, ${JSON.stringify(certifications)}::jsonb
      ) RETURNING id
    `
    freelancerProfileId = newProfile[0].id
  }

  if (skills_raw) {
    await sql`DELETE FROM freelancer_skills WHERE freelancer_id = ${freelancerProfileId}`
    const skillNames = skills_raw.split(',').map((s) => s.trim()).filter(Boolean)
    for (const name of skillNames) {
      const skill = await sql`
        INSERT INTO skills (name) VALUES (${name})
        ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
        RETURNING id
      `
      await sql`
        INSERT INTO freelancer_skills (freelancer_id, skill_id)
        VALUES (${freelancerProfileId}, ${skill[0].id})
        ON CONFLICT DO NOTHING
      `
    }
  }

  revalidatePath('/dashboard')
  revalidatePath('/dashboard/profile')
}
