import { sql } from '@/lib/db'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Icon } from '@/components/icons'
import { Badge } from '@/components/ui/Badge'
import { ContactOptions } from '@/components/ContactOptions'
import { ReportButton } from '@/components/ReportButton'
import { LinkButton } from '@/components/ui/Button'
import { formatBudget, timeAgo } from '@/lib/format'
import { site } from '@/lib/site'
import { getViewer } from '@/lib/access'
import Link from 'next/link'

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const jobs = await sql`
    SELECT title, LEFT(description, 160) AS description_short
    FROM jobs
    WHERE slug = ${params.slug} AND status = 'approved'
  `
  const job = jobs[0]
  if (!job) return { title: 'Job Not Found' }

  return {
    title: `${job.title} | Umsebenzi Hub`,
    description: job.description_short,
    openGraph: {
      title: job.title,
      description: job.description_short,
      type: 'article',
      url: `${site.url}/jobs/${params.slug}`,
    },
  }
}

function paymentTypeLabel(t?: string | null) {
  switch (t) {
    case 'hourly':
      return 'per hour'
    case 'daily':
      return 'per day'
    case 'monthly':
      return 'per month'
    default:
      return 'fixed project'
  }
}

function parseRequiredDocs(raw: unknown): { label: string; required: boolean }[] {
  let arr: unknown = raw
  if (typeof raw === 'string') {
    try {
      arr = JSON.parse(raw)
    } catch {
      arr = []
    }
  }
  if (!Array.isArray(arr)) return []
  return arr
    .filter((x: any) => x && typeof x.label === 'string' && x.label.trim())
    .map((x: any) => ({ label: x.label, required: !!x.required }))
}

export default async function JobDetailPage({ params }: { params: { slug: string } }) {
  const viewer = await getViewer()
  const isFreelancer = viewer?.role === 'freelancer'

  const jobs = await sql`
    SELECT j.*, p.full_name as client_name, p.whatsapp_number, u.email as client_email,
           c.name as category_name
    FROM jobs j
    JOIN profiles p ON j.client_id = p.id
    JOIN "user" u ON p.id = u.id
    LEFT JOIN categories c ON j.category_id = c.id
    WHERE j.slug = ${params.slug} AND j.status = 'approved'
  `

  const job = jobs[0]
  if (!job) notFound()

  const contextUrl = `${site.url}/jobs/${job.slug}`
  const isOwnJob = viewer?.userId === job.client_id
  const requiredDocs = parseRequiredDocs(job.required_documents)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    datePosted: new Date(job.created_at).toISOString(),
    employmentType:
      job.job_type === 'full_time'
        ? 'FULL_TIME'
        : job.job_type === 'part_time'
        ? 'PART_TIME'
        : 'CONTRACTOR',
    hiringOrganization: {
      '@type': 'Organization',
      name: job.client_name,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.city || 'Zimbabwe',
        addressCountry: 'ZW',
      },
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: job.currency,
      value: {
        '@type': 'QuantitativeValue',
        minValue: job.budget_min,
        maxValue: job.budget_max,
        unitText:
          job.budget_type === 'hourly'
            ? 'HOUR'
            : job.budget_type === 'daily'
            ? 'DAY'
            : job.budget_type === 'monthly'
            ? 'MONTH'
            : 'YEAR',
      },
    },
  }

  const hasTermsBlock =
    job.rate_negotiable ||
    job.payment_terms ||
    job.duration ||
    job.certification_required ||
    job.proposal_deadline

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="glass-strong rounded-3xl p-5 shadow-glass sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="mb-2 flex flex-wrap items-center gap-3">
                <Badge
                  tone="neutral"
                  className="bg-gray-100/80 text-gray-700 dark:bg-white/10 dark:text-gray-300"
                >
                  {job.category_name}
                </Badge>
                <span className="font-typewriter text-sm text-gray-500 dark:text-gray-400">
                  Posted {timeAgo(job.created_at)}
                </span>
              </div>
              <h1 className="font-display text-2xl text-gray-900 sm:text-3xl dark:text-white">
                {job.title}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-typewriter text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center gap-1.5 font-medium text-gray-900 dark:text-white">
                  <Icon name="briefcase" size={16} />
                  <Link
                    href={`/clients/${job.client_id}`}
                    className="hover:text-brand hover:underline"
                  >
                    {job.client_name}
                  </Link>
                </span>
                <span className="flex items-center gap-1.5">
                  <Icon name="globe" size={16} /> {String(job.work_mode).replace('_', '-')}
                </span>
                <span className="flex items-center gap-1.5">
                  <Icon name="map-pin" size={16} /> {job.city || 'Remote / Anywhere'}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 sm:items-end">
              <ReportButton targetType="job" targetId={job.id} />
              <div className="w-full shrink-0 rounded-2xl border border-gray-100/50 bg-gray-50/80 p-4 sm:w-auto dark:border-white/10 dark:bg-white/5">
                <p className="font-typewriter text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                  Budget
                </p>
                <p className="font-display text-2xl text-brand">
                  {formatBudget(job.budget_min, job.budget_max, job.currency, job.budget_type)}
                </p>
                <p className="mt-1 font-typewriter text-[11px] uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                  {paymentTypeLabel(job.budget_type)}
                  {job.rate_negotiable ? ' · negotiable' : ''}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-200/60 pt-8 dark:border-white/10">
            <h2 className="mb-4 font-display text-xl text-gray-900 dark:text-white">
              Job description
            </h2>
            <p className="whitespace-pre-wrap font-typewriter text-gray-600 dark:text-gray-300">
              {job.description}
            </p>
          </div>

          {requiredDocs.length > 0 && (
            <div className="mt-8 border-t border-gray-200/60 pt-8 dark:border-white/10">
              <h2 className="mb-4 font-display text-xl text-gray-900 dark:text-white">
                Documents required to be awarded this gig
              </h2>
              <ul className="space-y-2">
                {requiredDocs.map((d, i) => (
                  <li
                    key={i}
                    className="glass flex items-center justify-between gap-3 rounded-xl p-3"
                  >
                    <span className="font-typewriter text-sm text-gray-800 dark:text-gray-200">
                      {d.label}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 font-typewriter text-[11px] font-bold uppercase tracking-[0.08em] ${
                        d.required
                          ? 'bg-brand/10 text-brand dark:bg-brand/20'
                          : 'bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-400'
                      }`}
                    >
                      {d.required ? 'Required' : 'Optional'}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 font-typewriter text-xs text-gray-500 dark:text-gray-400">
                Freelancers attach these from their document library when they apply.
              </p>
            </div>
          )}

          {hasTermsBlock && (
            <div className="mt-8 border-t border-gray-200/60 pt-8 dark:border-white/10">
              <h2 className="mb-4 font-display text-xl text-gray-900 dark:text-white">
                Payment terms and requirements
              </h2>
              <dl className="grid gap-4 sm:grid-cols-2">
                {job.payment_terms && (
                  <div className="glass rounded-2xl p-4">
                    <dt className="font-typewriter text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                      Payment schedule
                    </dt>
                    <dd className="mt-1 whitespace-pre-wrap font-display text-sm text-gray-900 dark:text-white">
                      {job.payment_terms}
                    </dd>
                  </div>
                )}
                {job.duration && (
                  <div className="glass rounded-2xl p-4">
                    <dt className="font-typewriter text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                      Duration
                    </dt>
                    <dd className="mt-1 font-display text-sm text-gray-900 dark:text-white">
                      {job.duration}
                    </dd>
                  </div>
                )}
                {job.certification_required && (
                  <div className="glass rounded-2xl p-4">
                    <dt className="font-typewriter text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                      Certification required
                    </dt>
                    <dd className="mt-1 font-display text-sm text-gray-900 dark:text-white">
                      {job.certification_required}
                    </dd>
                  </div>
                )}
                {job.proposal_deadline && (
                  <div className="glass rounded-2xl p-4">
                    <dt className="font-typewriter text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                      Proposals close
                    </dt>
                    <dd className="mt-1 font-display text-sm text-gray-900 dark:text-white">
                      {new Date(job.proposal_deadline).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </dd>
                  </div>
                )}
                {job.rate_negotiable && (
                  <div className="glass rounded-2xl p-4">
                    <dt className="font-typewriter text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                      Negotiable
                    </dt>
                    <dd className="mt-1 font-display text-sm text-gray-900 dark:text-white">
                      Rate open to discussion
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}

          <div className="mt-8 border-t border-gray-200/60 pt-8 dark:border-white/10">
            <h2 className="mb-3 font-display text-xl text-gray-900 dark:text-white">
              Required skills
            </h2>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-lg bg-gray-100/80 px-3 py-1 font-typewriter text-sm font-medium text-gray-700 dark:bg-white/10 dark:text-gray-300">
                Communication
              </span>
              <span className="rounded-lg bg-gray-100/80 px-3 py-1 font-typewriter text-sm font-medium text-gray-700 dark:bg-white/10 dark:text-gray-300">
                {job.category_name}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-brand/20 bg-brand/5 p-5 sm:mt-10 sm:gap-6 sm:p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-display font-bold text-gray-900 dark:text-white">
                Interested in this job?
              </h3>
              <p className="mt-1 font-typewriter text-sm text-gray-500 dark:text-gray-400">
                {isFreelancer
                  ? 'Apply with a short proposal. The client gets an email right away.'
                  : viewer
                  ? isOwnJob
                    ? 'This is your job. Review proposals in your dashboard.'
                    : 'Contact the client directly or post your own job.'
                  : 'Log in with a freelancer account to apply.'}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {isFreelancer && (
                <LinkButton
                  href={`/jobs/${job.slug}/apply`}
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  Apply now
                </LinkButton>
              )}
              {!viewer && (
                <LinkButton
                  href={`/login?redirect=${encodeURIComponent(`/jobs/${job.slug}/apply`)}`}
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  Log in to apply
                </LinkButton>
              )}
              {viewer && isOwnJob && (
                <LinkButton
                  href={`/dashboard/jobs/${job.id}`}
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  View proposals
                </LinkButton>
              )}
              <div className="w-full sm:w-auto">
                <ContactOptions
                  targetId={job.client_id}
                  targetName={job.client_name}
                  phone={job.whatsapp_number}
                  email={job.client_email}
                  contextTitle={job.title}
                  contextUrl={contextUrl}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
