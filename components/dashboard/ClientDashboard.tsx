import Link from 'next/link'
import { LinkButton } from '../ui/Button'
import { Icon } from '../icons'
import { formatBudget, timeAgo } from '@/lib/format'

export function ClientDashboard({
  profile,
  recentJobs = [],
}: {
  profile: any
  recentJobs: any[]
}) {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="relative flex flex-col justify-center overflow-hidden rounded-3xl bg-brand p-8 text-white shadow-[0_20px_40px_-20px_rgba(229,62,62,0.4)] md:col-span-2">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <h2 className="relative z-10 font-display text-2xl">
            Need to hire someone?
          </h2>
          <p className="relative z-10 mt-2 max-w-md font-typewriter text-sm text-white/90">
            Post a job for free and receive proposals from vetted Zimbabwean freelancers.
          </p>
          <div className="relative z-10 mt-6">
            <LinkButton href="/dashboard/jobs/new" variant="dark">
              Post a new job <Icon name="arrow-right" size={16} />
            </LinkButton>
          </div>
        </div>

        <div className="glass-strong flex flex-col justify-center rounded-3xl p-6 shadow-glass">
          <h3 className="mb-4 font-display font-semibold text-gray-900 dark:text-white">
            Quick links
          </h3>
          <div className="space-y-2">
            <Link
              href="/dashboard/messages"
              className="flex items-center gap-3 rounded-xl p-2 font-typewriter text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100/50 hover:text-brand dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-brand"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Icon name="message-square" size={16} />
              </span>
              Messages
            </Link>
            <Link
              href="/dashboard/jobs"
              className="flex items-center gap-3 rounded-xl p-2 font-typewriter text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100/50 hover:text-brand dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-brand"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Icon name="briefcase" size={16} />
              </span>
              My posted jobs
            </Link>
            <Link
              href="/dashboard/saved"
              className="flex items-center gap-3 rounded-xl p-2 font-typewriter text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100/50 hover:text-brand dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-brand"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Icon name="star" size={16} />
              </span>
              Saved freelancers
            </Link>
          </div>
        </div>
      </div>

      <div className="glass-strong rounded-3xl p-6 shadow-glass">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-display font-semibold text-gray-900 dark:text-white">
            Your recent jobs
          </h3>
          <Link
            href="/dashboard/jobs"
            className="font-typewriter text-sm font-medium text-brand hover:underline"
          >
            View all
          </Link>
        </div>

        {recentJobs.length === 0 ? (
          <div className="py-10 text-center font-typewriter text-sm text-gray-500 dark:text-gray-400">
            You haven&apos;t posted any jobs yet.
          </div>
        ) : (
          <div className="space-y-4">
            {recentJobs.map((job) => (
              <div
                key={job.id}
                className="flex items-center justify-between border-b border-gray-200/60 pb-4 last:border-0 last:pb-0 dark:border-white/10"
              >
                <div>
                  <h4 className="font-display font-medium text-gray-900 dark:text-white">
                    {job.title}
                  </h4>
                  <p className="mt-1 font-typewriter text-xs text-gray-500 dark:text-gray-400">
                    {job.category_name} ·{' '}
                    {formatBudget(job.budget_min, job.budget_max, job.currency, job.budget_type)}
                  </p>
                </div>
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 font-typewriter text-[11px] font-bold uppercase tracking-[0.08em] ${
                    job.status === 'approved'
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      : job.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                      : 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-400'
                  }`}
                >
                  {job.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
