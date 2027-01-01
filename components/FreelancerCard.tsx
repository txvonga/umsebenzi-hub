import Link from 'next/link'
import { Avatar } from './Avatar'
import { Icon } from './icons'
import { SkillTag } from './ui/SkillTag'
import { SaveButton } from './SaveButton'
import { formatRate } from '@/lib/format'
import type { FreelancerSummary } from '@/types'

function rateLabel(f: FreelancerSummary): string {
  if (f.hourly_rate != null && f.hourly_rate > 0) {
    return formatRate(f.hourly_rate, f.currency)
  }
  if (f.monthly_rate != null && f.monthly_rate > 0) {
    return f.currency === 'USD' ? `$${f.monthly_rate}/mo` : `ZiG ${f.monthly_rate}/mo`
  }
  if (f.project_from != null && f.project_from > 0) {
    return f.currency === 'USD' ? `From $${f.project_from}` : `From ZiG ${f.project_from}`
  }
  return 'Rates on request'
}

export function FreelancerCard({ f, isSaved = false }: { f: FreelancerSummary; isSaved?: boolean }) {
  return (
    <article className="group glass-strong relative overflow-hidden rounded-2xl p-5 shadow-glass transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_16px_40px_-16px_rgba(229,62,62,0.20)] dark:hover:border-brand/40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:from-white/[0.03]"
      />

      <div className="relative">
        <SaveButton itemType="freelancer" itemId={f.id} initialSaved={isSaved} />

        <div className="flex items-start gap-4">
          <Avatar name={f.full_name} src={f.avatar_url} size={56} />
          <div className="min-w-0 flex-1 pr-9">
            <div className="flex items-center gap-1.5">
              <h3 className="truncate text-base font-semibold text-gray-900 dark:text-white">
                <Link
                  href={`/freelancers/${f.slug}`}
                  className="focus-visible:outline-none focus-visible:underline"
                >
                  {f.full_name}
                </Link>
              </h3>
              {f.is_verified && (
                <span className="text-brand" title="Verified profile">
                  <Icon name="check-badge" size={15} />
                </span>
              )}
            </div>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              {f.headline}
            </p>
          </div>
        </div>

        {f.skills.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {f.skills.slice(0, 3).map((s) => (
              <SkillTag key={s}>{s}</SkillTag>
            ))}
            {f.skills.length > 3 && <SkillTag>+{f.skills.length - 3}</SkillTag>}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-2 text-sm">
          <span className="inline-flex items-center gap-1 text-gray-500 dark:text-gray-400">
            <Icon name="map-pin" size={14} /> {f.city}
          </span>
          <span className="font-semibold text-gray-900 dark:text-white">
            {rateLabel(f)}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 text-xs dark:border-white/5">
          <span className="inline-flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
            {f.rating != null && f.reviews_count > 0 ? (
              <>
                <Icon name="star" size={13} className="text-brand" />
                {Number(f.rating).toFixed(1)} ({f.reviews_count})
              </>
            ) : (
              <span className="text-gray-400 dark:text-gray-500">New</span>
            )}
          </span>
          <span
            className={
              f.availability === 'available'
                ? 'inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-1 font-medium text-brand'
                : 'inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 font-medium text-gray-500 dark:bg-white/5 dark:text-gray-400'
            }
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
            {f.availability === 'available' ? 'Available' : f.availability === 'busy' ? 'Busy' : 'Unavailable'}
          </span>
        </div>
      </div>
    </article>
  )
}
