import { sql } from '@/lib/db'
import { JobCard } from '@/components/JobCard'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { site } from '@/lib/site'
import type { JobSummary } from '@/types'

export async function generateMetadata({ params }: { params: { slug: string; category: string } }): Promise<Metadata> {
  const mode = params.slug.replace('_', '-')
  const category = params.category.replace('-', ' ')
  return {
    title: `${mode} ${category} Jobs in Zimbabwe | Umsebenzi Hub`,
    description: `Browse the latest ${mode} ${category} opportunities in Zimbabwe.`,
    alternates: {
      canonical: `${site.url}/jobs/${params.slug}/${params.category}`,
    },
  }
}

export default async function SeoJobPage({ params }: { params: { slug: string; category: string } }) {
  const jobsData = await sql`
    SELECT j.id, j.slug, j.title, j.description, j.work_mode, j.job_type,
           j.budget_type, j.budget_min, j.budget_max, j.currency, j.city, j.created_at,
           j.client_id,
           p.full_name as client_name, p.is_verified as client_verified,
           c.name as category_name
    FROM jobs j
    JOIN profiles p ON j.client_id = p.id
    JOIN categories c ON j.category_id = c.id
    WHERE j.status = 'approved' AND j.work_mode = ${params.slug}::work_mode AND c.slug = ${params.category}
    ORDER BY j.created_at DESC
    LIMIT 24
  `

  const jobs: JobSummary[] = jobsData.map((r: any) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    client_id: r.client_id,
    client_name: r.client_name,
    client_verified: !!r.client_verified,
    category: r.category_name,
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
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl capitalize">
          {params.slug.replace('_', '-')} {params.category.replace('-', ' ')} Jobs
        </h1>
        <p className="mt-4 text-gray-500 dark:text-gray-400">
          Browse the latest {params.slug.replace('_', '-')} {params.category.replace('-', ' ')} opportunities in Zimbabwe.
        </p>
      </div>

      {jobs.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 dark:text-gray-400">No jobs found for this search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {jobs.map((j) => <JobCard key={j.id} j={j} />)}
        </div>
      )}
    </div>
  )
}
