import Link from 'next/link'
import { Icon } from './icons'
import { SkillTag } from './ui/SkillTag'
import { Badge } from './ui/Badge'
import { SaveButton } from './SaveButton'
import { formatBudget, timeAgo } from '@/lib/format'
import type { JobSummary } from '@/types'

const WORK_MODE_LABEL: Record<JobSummary['work_mode'], string> = {
  remote: 'Remote',
  hybrid: 'Hybrid',
  on_site: 'On-site',
}
const JOB_TYPE_LABEL: Record<JobSummary['job_type'], string> = {
  freelance_project: 'Project',
  part_time: 'Part-time',
  full_time: 'Full-time',
  contract: 'Contract',
  internship: 'Internship',
}

export function JobCard({ j, isSaved = false }: { j: JobSummary; isSaved?: boolean }) {
  return (
    <article className="group glass-strong relative overflow-hidden rounded-2xl p-6 shadow-glass transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_16px_40px_-16px_rgba(229,62,62,0.20)] dark:hover:border-brand/40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:from-white/[0.03]"
      />

      <div className="relative">
        <SaveButton itemType="job" itemId={j.id} initialSaved={isSaved} />

        <div className="flex items-start justify-between gap-3 pr-9">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold leading-snug text-gray-900 dark:text-white">
              <Link
                href={`/jobs/${j.slug}`}
                className="focus-visible:outline-none focus-visible:underline"
              >
                {j.title}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              <Link href={`/clients/${j.client_id}`} className="hover:text-brand hover:underline">
                {j.client_name}
              </Link>
              {j.client_verified && (
                <span className="ml-2 inline-flex items-center gap-1 text-brand">
                  <Icon name="check-badge" size={13} /> Verified
                </span>
              )}
            </p>
          </div>
          <Badge
            tone="neutral"
            className="border-none bg-gray-100/80 text-gray-600 dark:bg-white/5 dark:text-white/80"
          >
            {JOB_TYPE_LABEL[j.job_type]}
          </Badge>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
          {j.description_short}
        </p>

        {j.skills.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {j.skills.slice(0, 3).map((s) => (
              <SkillTag key={s}>{s}</SkillTag>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-gray-100 pt-4 text-sm dark:border-white/5">
          <span className="font-semibold text-brand">
            {formatBudget(j.budget_min, j.budget_max, j.currency, j.budget_type)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
            <Icon name="globe" size={14} /> {WORK_MODE_LABEL[j.work_mode]}
          </span>
          {j.city && (
            <span className="inline-flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
              <Icon name="map-pin" size={14} /> {j.city}
            </span>
          )}
          <span className="ml-auto text-xs text-gray-400 dark:text-gray-500">{timeAgo(j.posted_at)}</span>
        </div>
      </div>
    </article>
  )
}
