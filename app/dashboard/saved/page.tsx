import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { sql } from '@/lib/db'
import { JobCard } from '@/components/JobCard'
import { FreelancerCard } from '@/components/FreelancerCard'
import type { JobSummary, FreelancerSummary } from '@/types'

export default async function SavedItemsPage() {
  const session = await auth.api.getSession({ headers: headers() })
  if (!session) redirect('/login')

  const roleRows = await sql`SELECT role FROM profiles WHERE id = ${session.user.id}`
  const role = roleRows[0]?.role || 'freelancer'
  const isClient = role === 'client' || role === 'admin'

  const savedJobsData = await sql`
    SELECT j.id, j.slug, j.title, j.description, j.work_mode, j.job_type,
           j.budget_type, j.budget_min, j.budget_max, j.currency, j.city, j.created_at,
           j.client_id,
           p.full_name as client_name, p.is_verified as client_verified,
           c.name as category_name
    FROM saved_items s
    JOIN jobs j ON s.item_id = j.id
    JOIN profiles p ON j.client_id = p.id
    LEFT JOIN categories c ON j.category_id = c.id
    WHERE s.user_id = ${session.user.id} AND s.item_type = 'job'
    ORDER BY s.created_at DESC
  `

  let savedFreelancersData: any[] = []
  if (isClient) {
    savedFreelancersData = await sql`
      SELECT f.id, f.slug, f.headline, f.hourly_rate, f.monthly_rate, f.project_from,
             f.work_mode, f.currency, f.availability,
             p.full_name, COALESCE(f.city, p.city) AS city, p.avatar_url, p.is_verified,
             p.whatsapp_number,
             c.name as category_name,
             COALESCE(ARRAY(
               SELECT s.name FROM freelancer_skills fs
               JOIN skills s ON fs.skill_id = s.id
               WHERE fs.freelancer_id = f.id
             ), '{}'::text[]) AS skills
      FROM saved_items s
      JOIN freelancer_profiles f ON s.item_id = f.id
      JOIN profiles p ON f.user_id = p.id
      LEFT JOIN categories c ON f.category_id = c.id
      WHERE s.user_id = ${session.user.id} AND s.item_type = 'freelancer'
      ORDER BY s.created_at DESC
    `
  }

  const jobs: JobSummary[] = savedJobsData.map((r: any) => ({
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
    budget_min: r.budget_min != null ? Number(r.budget_min) : 0,
    budget_max: r.budget_max != null ? Number(r.budget_max) : 0,
    currency: r.currency,
    city: r.city,
    posted_at: new Date(r.created_at).toISOString(),
    skills: [],
    description_short: (r.description ?? '').slice(0, 160),
  }))

  const freelancers: FreelancerSummary[] = savedFreelancersData.map((r: any) => ({
    id: r.id,
    slug: r.slug,
    full_name: r.full_name,
    headline: r.headline ?? '',
    avatar_url: r.avatar_url,
    city: r.city || 'Zimbabwe',
    category: r.category_name ?? 'Other',
    skills: r.skills ?? [],
    hourly_rate: r.hourly_rate != null ? Number(r.hourly_rate) : null,
    monthly_rate: r.monthly_rate != null ? Number(r.monthly_rate) : null,
    project_from: r.project_from != null ? Number(r.project_from) : null,
    work_mode: r.work_mode ?? null,
    currency: r.currency,
    availability: r.availability,
    is_verified: !!r.is_verified,
    rating: null,
    reviews_count: 0,
    whatsapp_number: r.whatsapp_number ?? '',
  }))

  return (
    <div>
      <div className="mb-10">
        <h1 className="font-display text-3xl text-gray-900 dark:text-white">Saved items</h1>
        <p className="mt-2 font-typewriter text-sm text-gray-500 dark:text-gray-400">
          Jobs and freelancers you have bookmarked.
        </p>
      </div>

      <div className="space-y-12">
        <section>
          <h2 className="mb-6 font-display text-xl text-gray-900 dark:text-white">
            Saved jobs
          </h2>
          {jobs.length === 0 ? (
            <div className="glass-strong rounded-2xl p-12 text-center shadow-glass">
              <p className="font-typewriter text-gray-500 dark:text-gray-400">
                No saved jobs yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {jobs.map((j) => (
                <JobCard key={j.id} j={j} isSaved={true} />
              ))}
            </div>
          )}
        </section>

        {isClient && (
          <section>
            <h2 className="mb-6 font-display text-xl text-gray-900 dark:text-white">
              Saved freelancers
            </h2>
            {freelancers.length === 0 ? (
              <div className="glass-strong rounded-2xl p-12 text-center shadow-glass">
                <p className="font-typewriter text-gray-500 dark:text-gray-400">
                  No saved freelancers yet.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {freelancers.map((f) => (
                  <FreelancerCard key={f.id} f={f} isSaved={true} />
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  )
}
