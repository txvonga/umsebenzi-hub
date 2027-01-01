import { sql } from '@/lib/db'
import { notFound } from 'next/navigation'
import { ApplyForm } from './ApplyForm'
import { Icon } from '@/components/icons'
import { requireFreelancerAccount } from '@/lib/access'

export default async function ApplyPage({ params }: { params: { slug: string } }) {
  await requireFreelancerAccount(`/jobs/${params.slug}/apply`)

  const jobs = await sql`
    SELECT j.id, j.title, p.full_name as client_name
    FROM jobs j
    JOIN profiles p ON j.client_id = p.id
    WHERE j.slug = ${params.slug} AND j.status = 'approved'
  `

  const job = jobs[0]
  if (!job) notFound()

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="glass-strong mb-8 rounded-3xl p-8 shadow-glass">
        <p className="mb-2 font-typewriter text-sm font-medium text-brand">Applying for</p>
        <h1 className="font-display text-3xl text-gray-900 dark:text-white">{job.title}</h1>
        <p className="mt-3 flex items-center gap-2 font-typewriter text-gray-500 dark:text-gray-400">
          <Icon name="briefcase" size={16} /> {job.client_name}
        </p>
      </div>

      <ApplyForm jobId={job.id} />
    </div>
  )
}
