import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { sql } from '@/lib/db'
import Link from 'next/link'
import { timeAgo } from '@/lib/format'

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

export default async function MyProposalsPage() {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  const proposals = await sql`
    SELECT p.*, j.title as job_title, j.slug as job_slug, pr.full_name as client_name
    FROM proposals p
    JOIN jobs j ON p.job_id = j.id
    JOIN profiles pr ON j.client_id = pr.id
    WHERE p.freelancer_id = ${session.user.id}
    ORDER BY p.created_at DESC
  `

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-gray-900 dark:text-white">My proposals</h1>
        <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
          Track the jobs you have applied for.
        </p>
      </div>

      <div className="space-y-4">
        {proposals.length === 0 ? (
          <div className="glass-strong rounded-3xl p-12 text-center shadow-glass">
            <p className="font-typewriter text-gray-500 dark:text-gray-400">
              You haven&apos;t sent any proposals yet.
            </p>
            <Link
              href="/jobs"
              className="mt-4 inline-block font-typewriter font-medium text-brand hover:underline"
            >
              Browse jobs
            </Link>
          </div>
        ) : (
          proposals.map((p) => {
            const docs = parseJsonArray(p.attached_documents)
            return (
              <div
                key={p.id}
                className="glass-strong rounded-2xl p-6 shadow-glass transition-all hover:-translate-y-0.5 hover:border-brand/30"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-lg text-gray-900 dark:text-white">
                      <Link
                        href={`/jobs/${p.job_slug}`}
                        className="hover:text-brand hover:underline"
                      >
                        {p.job_title}
                      </Link>
                    </h3>
                    <p className="mt-1 font-typewriter text-sm text-gray-500 dark:text-gray-400">
                      Client: {p.client_name}
                    </p>
                    <p className="mt-2 font-typewriter text-xs text-gray-400">
                      Sent {timeAgo(p.created_at)}
                      {docs.length > 0
                        ? ` · ${docs.length} document${docs.length === 1 ? '' : 's'} attached`
                        : ''}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 font-typewriter text-[11px] font-bold uppercase tracking-[0.08em] ${
                        p.status === 'accepted'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : p.status === 'shortlisted'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                          : p.status === 'declined'
                          ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                          : 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-400'
                      }`}
                    >
                      {p.status}
                    </span>
                    <span className="font-typewriter text-sm font-medium text-gray-900 dark:text-white">
                      Your rate: {p.proposed_rate} {p.currency}
                    </span>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
