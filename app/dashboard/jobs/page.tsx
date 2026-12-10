import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { sql } from '@/lib/db'
import { LinkButton } from '@/components/ui/Button'
import { formatBudget, timeAgo } from '@/lib/format'
import { Icon } from '@/components/icons'

export default async function MyJobsPage() {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  const jobs = await sql`
    SELECT j.*, c.name as category_name 
    FROM jobs j
    LEFT JOIN categories c ON j.category_id = c.id
    WHERE j.client_id = ${session.user.id}
    ORDER BY j.created_at DESC
  `

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Your posted jobs</h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Manage your jobs and view proposals.</p>
        </div>
        <LinkButton href="/dashboard/jobs/new" className="self-start">
          Post a new job <Icon name="sparkles" size={16} />
        </LinkButton>
      </div>

      <div className="space-y-4">
        {jobs.length === 0 ? (
          <div className="glass-strong rounded-2xl p-12 text-center shadow-glass">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400 dark:bg-white/5">
              <Icon name="briefcase" size={24} />
            </div>
            <p className="text-gray-500 dark:text-gray-400">You haven&apos;t posted any jobs yet.</p>
            <LinkButton href="/dashboard/jobs/new" variant="secondary" className="mt-6">
              Post your first job
            </LinkButton>
          </div>
        ) : (
          jobs.map((job) => (
            <div key={job.id} className="glass-strong flex flex-col gap-4 rounded-2xl p-6 shadow-glass transition-all hover:-translate-y-0.5 hover:border-brand/30 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{job.title}</h3>
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
                    job.status === 'approved' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    job.status === 'pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                    'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-400'
                  }`}>
                    {job.status}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span>{job.category_name}</span>
                  <span>{formatBudget(job.budget_min, job.budget_max, job.currency, job.budget_type)}</span>
                  <span>Posted {timeAgo(job.created_at)}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <LinkButton href={`/dashboard/jobs/${job.id}`} variant="secondary" size="sm">
                  Manage & View Proposals
                </LinkButton>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
