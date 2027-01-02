'use server'

import { sql } from '@/lib/db'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'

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

export async function createJob(formData: FormData) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')

  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const category_id = formData.get('category_id') as string
  const job_type = formData.get('job_type') as string
  const work_mode = formData.get('work_mode') as string
  const budget_type = formData.get('budget_type') as string
  const budget_min = parseFloat(formData.get('budget_min') as string)
  const budget_max = parseFloat(formData.get('budget_max') as string)
  const currency = formData.get('currency') as string
  const city = ((formData.get('city') as string) || '').trim() || null
  const rate_negotiable = formData.get('rate_negotiable') === 'true'
  const payment_terms = ((formData.get('payment_terms') as string) || '').trim() || null
  const duration = ((formData.get('duration') as string) || '').trim() || null
  const certification_required =
    ((formData.get('certification_required') as string) || '').trim() || null
  const deadlineRaw = ((formData.get('proposal_deadline') as string) || '').trim()
  const proposal_deadline = deadlineRaw || null

  if (!budget_min || !budget_max) throw new Error('Please enter a valid budget range.')
  if (budget_max < budget_min) throw new Error('Maximum budget must be greater than minimum.')

  // Parse required documents (jsonb array of { label, required })
  const requiredDocsRaw = (formData.get('required_documents') as string) || ''
  let required_documents: { label: string; required: boolean }[] = []
  if (requiredDocsRaw) {
    try {
      const parsed = JSON.parse(requiredDocsRaw)
      if (Array.isArray(parsed)) {
        required_documents = parsed
          .filter((x) => x && typeof x.label === 'string' && x.label.trim())
          .map((x) => ({
            label: String(x.label).trim().slice(0, 120),
            required: !!x.required,
          }))
          .slice(0, 10)
      }
    } catch {
      required_documents = []
    }
  }

  const baseSlug = slugify(title)
  const uniqueSlug = `${baseSlug}-${Math.floor(Math.random() * 1000)}`

  await sql`
    INSERT INTO jobs (
      client_id, title, slug, description, category_id, job_type, work_mode,
      budget_type, budget_min, budget_max, currency, city, status,
      rate_negotiable, payment_terms, duration, certification_required, proposal_deadline,
      required_documents
    ) VALUES (
      ${session.user.id}, ${title}, ${uniqueSlug}, ${description}, ${category_id},
      ${job_type}::job_type, ${work_mode}::work_mode, ${budget_type}::budget_type,
      ${budget_min}, ${budget_max}, ${currency}::currency_type, ${city}, 'pending',
      ${rate_negotiable}, ${payment_terms}, ${duration}, ${certification_required}, ${proposal_deadline},
      ${JSON.stringify(required_documents)}::jsonb
    )
  `

  revalidatePath('/dashboard')
  revalidatePath('/dashboard/jobs')
}
