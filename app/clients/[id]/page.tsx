import { sql } from '@/lib/db'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Avatar } from '@/components/Avatar'
import { Icon } from '@/components/icons'
import { JobCard } from '@/components/JobCard'
import { FadeIn } from '@/components/motion/FadeIn'
import { HoverCard } from '@/components/motion/HoverCard'
import type { JobSummary } from '@/types'

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const clients = await sql`SELECT full_name FROM profiles WHERE id = ${params.id}`
  const client = clients[0]
  if (!client) return { title: 'Client Not Found' }
  return { title: `${client.full_name} | Umsebenzi Hub` }
}

export default async function ClientProfilePage({ params }: { params: { id: string } }) {
  const clients = await sql`
    SELECT id, full_name, city, avatar_url, created_at, is_verified
    FROM profiles
    WHERE id = ${params.id} AND role = 'client'
  `
  const client = clients[0]
  if (!client) notFound()

  const jobsData = await sql`
    SELECT
      j.id, j.slug, j.title, j.description, j.work_mode, j.job_type,
      j.budget_type, j.budget_min, j.budget_max, j.currency, j.city, j.created_at,
      j.client_id,
      p.full_name AS client_name, p.is_verified AS client_verified,
      c.name AS category_name
    FROM jobs j
    JOIN profiles p ON j.client_id = p.id
    LEFT JOIN categories c ON j.category_id = c.id
    WHERE j.client_id = ${params.id} AND j.status = 'approved'
    ORDER BY j.created_at DESC
  `

  const jobs: JobSummary[] = jobsData.map((r: any) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    client_id: r.client_id,
    client_name: r.client_name,
    client_verified: !!r.client_verified,
    category: r.category_name ?? 'Other',
    work_mode: r.work_mode,
    job_type: r.job_type,
    budget_type: r.budget_type,
    budget_min: Number(r.budget_min),
    budget_max: Number(r.budget_max),
    currency: r.currency,
    city: r.city,
    posted_at: new Date(r.created_at).toISOString(),
    skills: [],
    description_short: (r.description ?? '').slice(0, 160),
  }))

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="glass-strong rounded-3xl p-8 shadow-glass">
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
            <Avatar name={client.full_name} src={client.avatar_url} size={96} />
            <div className="flex-1">
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <h1 className="font-display text-3xl text-gray-900 dark:text-white">
                  {client.full_name}
                </h1>
                {client.is_verified && (
                  <span className="text-brand" title="Verified client">
                    <Icon name="check-badge" size={24} />
                  </span>
                )}
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-4 font-typewriter text-sm text-gray-500 dark:text-gray-400 sm:justify-start">
                <span className="flex items-center gap-1">
                  <Icon name="map-pin" size={14} /> {client.city || 'Zimbabwe'}
                </span>
                <span className="flex items-center gap-1">
                  <Icon name="building" size={14} /> Client
                </span>
                <span className="flex items-center gap-1">
                  <Icon name="check" size={14} /> Joined{' '}
                  {new Date(client.created_at).toLocaleDateString('en-GB', {
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <div className="mt-4 rounded-2xl bg-brand/5 p-4 font-typewriter text-sm text-brand-700 dark:bg-brand/10 dark:text-brand">
                <p>
                  This client has posted {jobs.length} active {jobs.length === 1 ? 'job' : 'jobs'}{' '}
                  on Umsebenzi Hub.
                </p>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>

      <div className="mt-12">
        <FadeIn>
          <h2 className="mb-6 font-display text-2xl text-gray-900 dark:text-white">
            Active jobs by {client.full_name}
          </h2>
        </FadeIn>
        {jobs.length === 0 ? (
          <div className="glass-strong rounded-3xl p-12 text-center shadow-glass">
            <p className="font-typewriter text-gray-500 dark:text-gray-400">
              This client has no active jobs right now.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {jobs.map((j, i) => (
              <FadeIn key={j.id} delay={i * 0.05} className="h-full">
                <HoverCard className="h-full">
                  <JobCard j={j} />
                </HoverCard>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
