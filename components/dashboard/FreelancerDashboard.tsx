import Link from 'next/link'
import { LinkButton } from '../ui/Button'
import { Icon } from '../icons'
import { JobCard } from '../JobCard'
import type { JobSummary } from '@/types'

export function FreelancerDashboard({
  profile,
  completeness,
  whatsappClicks,
  profileViews,
  recommendedJobs = [],
}: {
  profile: any
  completeness: number
  whatsappClicks: number
  profileViews: number
  recommendedJobs?: JobSummary[]
}) {
  return (
    <div className="space-y-8">
      <div className="glass-strong rounded-3xl p-6 shadow-glass">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-gray-900 dark:text-white">
              Profile completeness
            </h2>
            <p className="font-typewriter text-sm text-gray-500 dark:text-gray-400">
              {completeness === 100
                ? 'Your profile is fully complete. Great job.'
                : 'Complete your profile to get hired faster.'}
            </p>
          </div>
          <span className="font-display text-2xl text-brand">{completeness}%</span>
        </div>
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-gray-200/50 dark:bg-white/10">
          <div
            className="h-full rounded-full bg-brand shadow-[0_0_10px_rgba(229,62,62,0.5)] transition-all duration-500"
            style={{ width: `${completeness}%` }}
          />
        </div>
        <div className="mt-6">
          <LinkButton href="/dashboard/profile" size="sm">
            {completeness === 100 ? 'View profile' : 'Complete profile'}
          </LinkButton>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="glass-strong rounded-3xl p-6 shadow-glass">
          <h3 className="mb-4 font-display font-semibold text-gray-900 dark:text-white">
            Your activity
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between font-typewriter text-sm">
              <span className="text-gray-500 dark:text-gray-400">Profile views</span>
              <span className="font-medium text-gray-900 dark:text-white">{profileViews}</span>
            </div>
            <div className="flex items-center justify-between font-typewriter text-sm">
              <span className="text-gray-500 dark:text-gray-400">WhatsApp clicks</span>
              <span className="font-medium text-brand">{whatsappClicks}</span>
            </div>
            <div className="flex items-center justify-between font-typewriter text-sm">
              <span className="text-gray-500 dark:text-gray-400">Proposals sent</span>
              <Link
                href="/dashboard/proposals"
                className="font-medium text-brand hover:underline"
              >
                View
              </Link>
            </div>
          </div>
        </div>

        <div className="glass-strong rounded-3xl p-6 shadow-glass">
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
              href="/dashboard/proposals"
              className="flex items-center gap-3 rounded-xl p-2 font-typewriter text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100/50 hover:text-brand dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-brand"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Icon name="book-open" size={16} />
              </span>
              My proposals
            </Link>
            <Link
              href="/dashboard/portfolio"
              className="flex items-center gap-3 rounded-xl p-2 font-typewriter text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100/50 hover:text-brand dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-brand"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Icon name="palette" size={16} />
              </span>
              My portfolio
            </Link>
          </div>
        </div>

        <div className="glass-strong flex flex-col items-center justify-center rounded-3xl p-6 text-center shadow-glass">
          <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand/20 to-brand/5 text-brand shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]">
            <Icon name="search" size={24} />
          </span>
          <h3 className="font-display font-semibold text-gray-900 dark:text-white">
            Find work
          </h3>
          <p className="mb-4 mt-1 font-typewriter text-sm text-gray-500 dark:text-gray-400">
            Browse the latest jobs.
          </p>
          <LinkButton href="/jobs" variant="secondary" size="sm">
            Browse jobs
          </LinkButton>
        </div>
      </div>

      {recommendedJobs.length > 0 && (
        <div className="pt-4">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-display text-xl text-gray-900 dark:text-white">
                Recommended for you
              </h3>
              <p className="mt-1 font-typewriter text-sm text-gray-500 dark:text-gray-400">
                Recent jobs matching your category.
              </p>
            </div>
            <LinkButton
              href="/jobs"
              variant="ghost"
              size="sm"
              className="text-brand hover:bg-brand/10"
            >
              View all <Icon name="arrow-right" size={16} />
            </LinkButton>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {recommendedJobs.map((j) => (
              <JobCard key={j.id} j={j} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
