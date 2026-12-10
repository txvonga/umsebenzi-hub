'use server'

import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { sql } from '@/lib/db'
import { revalidatePath } from 'next/cache'

export async function markJobCompleted(jobId: string) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')

  // Verify ownership
  const jobs = await sql`SELECT id FROM jobs WHERE id = ${jobId} AND client_id = ${session.user.id}`
  if (jobs.length === 0) throw new Error('Job not found or unauthorized')

  await sql`UPDATE jobs SET completed_at = NOW() WHERE id = ${jobId}`
  revalidatePath(`/dashboard/jobs/${jobId}`)
}

export async function submitReview(formData: FormData) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')

  const jobId = formData.get('job_id') as string
  const freelancerId = formData.get('freelancer_id') as string
  const rating = Number(formData.get('rating'))
  const comment = formData.get('comment') as string

  if (!jobId || !freelancerId || !rating) throw new Error('Missing required fields')

  // Verify the client owns this job
  const jobs = await sql`SELECT id FROM jobs WHERE id = ${jobId} AND client_id = ${session.user.id}`
  if (jobs.length === 0) throw new Error('Unauthorized to review this job')

  await sql`
    INSERT INTO reviews (job_id, freelancer_id, client_id, rating, comment)
    VALUES (${jobId}, ${freelancerId}, ${session.user.id}, ${rating}, ${comment})
    ON CONFLICT (job_id, freelancer_id) DO UPDATE 
    SET rating = ${rating}, comment = ${comment}
  `

  revalidatePath(`/dashboard/jobs/${jobId}`)
  revalidatePath(`/freelancers/${freelancerId}`)
}
