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

export default async function ManageJobPage({ params }: { params: { id: string } }) {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  const jobs = await sql`
    SELECT * FROM jobs WHERE id = ${params.id} AND client_id = ${session.user.id}
  `
  const job = jobs[0]
  if (!job) notFound()

  const proposals = await sql`
    SELECT p.*, pr.full_name, pr.city, f.headline, f.slug as freelancer_slug, f.id as freelancer_profile_id
    FROM proposals p
    JOIN profiles pr ON p.freelancer_id = pr.id
    LEFT JOIN freelancer_profiles f ON f.user_id = pr.id
    WHERE p.job_id = ${job.id}
    ORDER BY p.created_at DESC
  `

  const reviews = await sql`SELECT * FROM reviews WHERE job_id = ${job.id}`
  const hasReview = reviews.length > 0
  const acceptedProposal = proposals.find(p => p.status === 'accepted')

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link href="/dashboard/jobs" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline">
          <Icon name="arrow-right" size={14} className="rotate-180" /> Back to jobs
        </Link>
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{job.title}</h1>
          <span className="inline-flex rounded-full bg-brand/10 px-3 py-1 text-sm font-medium capitalize text-brand">
            {job.completed_at ? 'Completed' : job.status}
          </span>
        </div>
      </div>

      {job.completed_at ? (
        <div className="space-y-8">
          <div className="glass-strong rounded-3xl p-8 shadow-glass text-center">
            <Icon name="check-badge" size={48} className="mx-auto text-green-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Job Completed</h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">This job was marked as completed. Thank you for using Umsebenzi Hub!</p>
          </div>

          {acceptedProposal && !hasReview && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Review {acceptedProposal.full_name}</h2>
              <ReviewForm jobId={job.id} freelancerId={acceptedProposal.freelancer_id} />
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Proposals received ({proposals.length})</h2>
            {acceptedProposal && (
              <form action={async () => {
                'use server'
                await markJobCompleted(job.id)
              }}>
                <button type="submit" className="rounded-xl bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700">
                  Mark Job as Completed
                </button>
              </form>
            )}
          </div>
          
          {proposals.length === 0 ? (
            <div className="glass-strong rounded-3xl p-12 text-center shadow-glass">
              <p className="text-gray-500 dark:text-gray-400">No proposals yet. Check back soon.</p>
            </div>
          ) : (
            proposals.map((proposal) => (
              <div key={proposal.id} className="glass-strong rounded-2xl p-6 shadow-glass">
                <div className="flex items-start gap-4">
                  <Avatar name={proposal.full_name} src={null} size={48} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        <Link href={`/freelancers/${proposal.freelancer_slug}`} className="hover:text-brand hover:underline">{proposal.full_name}</Link>
                      </h3>
                      <span className="font-bold text-gray-900 dark:text-white">{proposal.proposed_rate} {proposal.currency}</span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{proposal.headline || 'Freelancer'} • {proposal.city || 'Zimbabwe'}</p>
                    
                    <div className="mt-4 rounded-xl bg-gray-50/80 p-4 text-sm text-gray-700 dark:bg-white/5 dark:text-gray-300">
                      <p className="whitespace-pre-wrap">{proposal.cover_letter}</p>
                    </div>

                    <ProposalActions proposalId={proposal.id} currentStatus={proposal.status} />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
