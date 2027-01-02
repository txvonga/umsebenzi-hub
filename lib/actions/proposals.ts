'use server'

import { sql } from '@/lib/db'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { sendEmail } from '@/lib/email'
import { newProposalEmail, proposalStatusEmail } from '@/lib/email-templates'
import { createNotification } from '@/lib/actions/notifications'
import { site } from '@/lib/site'

export async function submitProposal(formData: FormData) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')

  const job_id = formData.get('job_id') as string
  const cover_letter = formData.get('cover_letter') as string
  const proposed_rate = parseFloat(formData.get('proposed_rate') as string)
  const currency = formData.get('currency') as string

  if (cover_letter.length < 50) {
    throw new Error('Cover letter must be at least 50 characters.')
  }

  const attachedRaw = (formData.get('attached_documents') as string) || ''
  let attached_documents: any[] = []
  if (attachedRaw) {
    try {
      const parsed = JSON.parse(attachedRaw)
      if (Array.isArray(parsed)) {
        attached_documents = parsed
          .filter((x) => x && typeof x.file_url === 'string' && typeof x.title === 'string')
          .map((x) => ({
            id: x.id ?? null,
            title: String(x.title).slice(0, 160),
            doc_type: String(x.doc_type ?? 'other').slice(0, 30),
            file_url: String(x.file_url),
            file_name: x.file_name ? String(x.file_name).slice(0, 160) : null,
          }))
          .slice(0, 10)
      }
    } catch {
      attached_documents = []
    }
  }

  try {
    await sql`
      INSERT INTO proposals (job_id, freelancer_id, cover_letter, proposed_rate, currency, attached_documents)
      VALUES (
        ${job_id}, ${session.user.id}, ${cover_letter}, ${proposed_rate},
        ${currency}::currency_type, ${JSON.stringify(attached_documents)}::jsonb
      )
    `
  } catch (error: any) {
    if (error.code === '23505') throw new Error('You have already applied to this job.')
    throw new Error('Failed to submit proposal.')
  }

  try {
    const rows = await sql`
      SELECT
        j.title AS job_title,
        u.email AS client_email,
        COALESCE(cp.full_name, 'there') AS client_name,
        COALESCE(fp.full_name, ${session.user.name ?? 'A freelancer'}) AS freelancer_name
      FROM jobs j
      JOIN "user" u ON u.id = j.client_id
      LEFT JOIN profiles cp ON cp.id = j.client_id
      LEFT JOIN profiles fp ON fp.id = ${session.user.id}
      WHERE j.id = ${job_id}
    `
    const row = rows[0]
    if (row?.client_email) {
      const baseUrl = (site.url || 'https://umsebenzi-hub.vercel.app').replace(/\/$/, '')
      await sendEmail({
        to: row.client_email,
        subject: `New proposal on “${row.job_title}”`,
        html: newProposalEmail({
          recipientName: row.client_name,
          freelancerName: row.freelancer_name,
          jobTitle: row.job_title,
          link: `${baseUrl}/dashboard/jobs/${job_id}`,
        }),
      })
    }
  } catch (err) {
    console.error('[submitProposal] email notification failed:', err)
  }

  revalidatePath('/dashboard/proposals')
  revalidatePath(`/jobs`)
}

export async function updateProposalStatus(
  proposalId: string,
  status: 'shortlisted' | 'accepted' | 'declined'
) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) throw new Error('Unauthorized')

  const proposals = await sql`
    SELECT p.id, p.job_id, p.freelancer_id, j.title AS job_title
    FROM proposals p
    JOIN jobs j ON p.job_id = j.id
    WHERE p.id = ${proposalId} AND j.client_id = ${session.user.id}
  `

  if (proposals.length === 0) throw new Error('Unauthorized')

  await sql`UPDATE proposals SET status = ${status}::proposal_status WHERE id = ${proposalId}`

  const proposal = proposals[0]

  // In-app notification (best-effort)
  try {
    const titles: Record<typeof status, string> = {
      accepted: 'Your proposal was approved',
      shortlisted: 'You were shortlisted',
      declined: 'Proposal declined',
    }
    const bodies: Record<typeof status, string> = {
      accepted: `The client approved your proposal for "${proposal.job_title}". Open the job to get in touch.`,
      shortlisted: `The client shortlisted your proposal for "${proposal.job_title}".`,
      declined: `The client declined your proposal for "${proposal.job_title}".`,
    }
    await createNotification({
      userId: proposal.freelancer_id,
      type: `proposal_${status}`,
      title: titles[status],
      body: bodies[status],
      link: '/dashboard/proposals',
    })
  } catch (err) {
    console.error('[updateProposalStatus] notification failed:', err)
  }

  // Email the freelancer on shortlist / acceptance (best-effort)
  if (status === 'shortlisted' || status === 'accepted') {
    try {
      const rows = await sql`
        SELECT
          u.email AS freelancer_email,
          COALESCE(p.full_name, 'there') AS freelancer_name
        FROM "user" u
        LEFT JOIN profiles p ON p.id = u.id
        WHERE u.id = ${proposal.freelancer_id}
      `
      const row = rows[0]
      if (row?.freelancer_email) {
        const baseUrl = (site.url || 'https://umsebenzi-hub.vercel.app').replace(/\/$/, '')
        await sendEmail({
          to: row.freelancer_email,
          subject:
            status === 'accepted'
              ? `Your proposal for “${proposal.job_title}” was accepted`
              : `You were shortlisted for “${proposal.job_title}”`,
          html: proposalStatusEmail({
            recipientName: row.freelancer_name,
            jobTitle: proposal.job_title,
            status,
            link: `${baseUrl}/dashboard/proposals`,
          }),
        })
      }
    } catch (err) {
      console.error('[updateProposalStatus] email notification failed:', err)
    }
  }

  revalidatePath('/dashboard/jobs')
  revalidatePath(`/dashboard/jobs/${proposal.job_id}`)
}
