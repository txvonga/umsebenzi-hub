import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect, notFound } from 'next/navigation'
import { sql } from '@/lib/db'
import { Avatar } from '@/components/Avatar'
import { Icon } from '@/components/icons'
import { ProposalActions } from './ProposalActions'
import { ReviewForm } from './ReviewForm'
import { markJobCompleted } from '@/lib/actions/reviews'
import Link from 'next/link'

function parseJsonArray(raw: unknown): any[] {
  let arr: unknown = raw
  if (typeof raw === 'string') {
    try {
      arr = JSON.parse(raw)
    } catch {
      arr = []
    }
  }
  return Array.isArray(arr) ? arr : []
}

export default async function ManageJobPage({ params }: { params: { id: string } }) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  const jobs = await sql`
    SELECT * FROM jobs WHERE id = ${params.id} AND client_id = ${session.user.id}
  `
  const job = jobs[0]
  if (!job) notFound()

  const proposals = await sql`
    SELECT p.*, pr.full_name, pr.city, pr.avatar_url,
           f.headline, f.slug as freelancer_slug, f.id as freelancer_profile_id
    FROM proposals p
    JOIN profiles pr ON p.freelancer_id = pr.id
    LEFT JOIN freelancer_profiles f ON f.user_id = pr.id
    WHERE p.job_id = ${job.id}
    ORDER BY p.created_at DESC
  `

  const reviews = await sql`SELECT * FROM reviews WHERE job_id = ${job.id}`
  const hasReview = reviews.length > 0
  const acceptedProposal = proposals.find((p) => p.status === 'accepted')

  const requiredDocs = parseJsonArray(job.required_documents).filter(
    (x: any) => x && typeof x.label === 'string' && x.label.trim()
  ) as { label: string; required: boolean }[]

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link
          href="/dashboard/jobs"
          className="mb-4 inline-flex items-center gap-1 font-typewriter text-sm font-medium text-brand hover:underline"
        >
          <Icon name="arrow-right" size={14} className="rotate-180" /> Back to jobs
        </Link>
        <div className="flex flex-wrap items-center gap-4">
          <h1 className="font-display text-3xl text-gray-900 dark:text-white">{job.title}</h1>
          <span className="inline-flex rounded-full bg-brand/10 px-3 py-1 font-typewriter text-xs font-bold uppercase tracking-[0.08em] text-brand">
            {job.completed_at ? 'Completed' : job.status}
          </span>
        </div>

        {requiredDocs.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-typewriter text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
              Documents requested:
            </span>
            {requiredDocs.map((d, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-white/60 px-2.5 py-1 font-typewriter text-[11px] text-gray-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300"
              >
                {d.label}
                {!d.required && <span className="text-gray-400">(optional)</span>}
              </span>
            ))}
          </div>
        )}
      </div>

      {job.completed_at ? (
        <div className="space-y-8">
          <div className="glass-strong rounded-3xl p-8 text-center shadow-glass">
            <Icon name="check-badge" size={48} className="mx-auto mb-4 text-green-500" />
            <h2 className="font-display text-2xl text-gray-900 dark:text-white">Job completed</h2>
            <p className="mt-2 font-typewriter text-gray-500 dark:text-gray-400">
              This job was marked as completed. Thank you for using Umsebenzi Hub!
            </p>
          </div>

          {acceptedProposal && !hasReview && (
            <div>
              <h2 className="font-display text-xl text-gray-900 dark:text-white">
                Review {acceptedProposal.full_name}
              </h2>
              <ReviewForm jobId={job.id} freelancerId={acceptedProposal.freelancer_id} />
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl text-gray-900 dark:text-white">
              Proposals received ({proposals.length})
            </h2>
            {acceptedProposal && (
              <form
                action={async () => {
                  'use server'
                  await markJobCompleted(job.id)
                }}
              >
                <button
                  type="submit"
                  className="rounded-xl bg-green-600 px-4 py-2 font-typewriter text-sm font-bold text-white transition hover:bg-green-700"
                >
                  Mark job as completed
                </button>
              </form>
            )}
          </div>

          {proposals.length === 0 ? (
            <div className="glass-strong rounded-3xl p-12 text-center shadow-glass">
              <p className="font-typewriter text-gray-500 dark:text-gray-400">
                No proposals yet. Check back soon.
              </p>
            </div>
          ) : (
            proposals.map((proposal) => {
              const docs = parseJsonArray(proposal.attached_documents).filter(
                (x: any) => x && typeof x.file_url === 'string'
              )
              return (
                <div key={proposal.id} className="glass-strong rounded-2xl p-6 shadow-glass">
                  <div className="flex items-start gap-4">
                    <Avatar
                      name={proposal.full_name}
                      src={proposal.avatar_url ?? null}
                      size={48}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg text-gray-900 dark:text-white">
                          <Link
                            href={`/freelancers/${proposal.freelancer_slug}`}
                            className="hover:text-brand hover:underline"
                          >
                            {proposal.full_name}
                          </Link>
                        </h3>
                        <span className="font-display text-gray-900 dark:text-white">
                          {proposal.proposed_rate} {proposal.currency}
                        </span>
                      </div>
                      <p className="font-typewriter text-sm text-gray-500 dark:text-gray-400">
                        {proposal.headline || 'Freelancer'} · {proposal.city || 'Zimbabwe'}
                      </p>

                      <div className="mt-4 rounded-xl bg-gray-50/80 p-4 font-typewriter text-sm text-gray-700 dark:bg-white/5 dark:text-gray-300">
                        <p className="whitespace-pre-wrap">{proposal.cover_letter}</p>
                      </div>

                      <div className="mt-3">
                        <p className="font-typewriter text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                          Attached documents ({docs.length})
                        </p>
                        {docs.length === 0 ? (
                          <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
                            No documents attached.
                          </p>
                        ) : (
                          <ul className="mt-1.5 flex flex-wrap gap-2">
                            {docs.map((d: any, i: number) => (
                              <li key={i}>
                                <a
                                  href={d.file_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-white/60 px-2.5 py-1 font-typewriter text-xs text-gray-700 transition hover:border-brand/40 hover:text-brand dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300"
                                >
                                  <Icon name="book-open" size={12} /> {d.title}
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <ProposalActions proposalId={proposal.id} currentStatus={proposal.status} />
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      )}
    </div>
  )
}
